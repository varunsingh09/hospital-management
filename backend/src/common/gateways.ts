/** Online payments. The amount always comes from the invoice on this server; a payment counts only after a signature or the gateway itself confirms it. */
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { config } from '../config.js';
import { PaymentGateways } from '../models/index.js';
import { decrypt } from './crypto.js';
export type Gateway = 'RAZORPAY' | 'CASHFREE' | 'MOCK';
export const GATEWAYS: Gateway[] = ['RAZORPAY', 'CASHFREE', 'MOCK'];
export interface GatewayAccount { keyId: string; secret: string; webhookSecret: string; live: boolean }
const E = config.payments; const fromEnv: Record<Gateway, GatewayAccount | null> = { RAZORPAY: E.razorpay.id ? { keyId: E.razorpay.id, secret: E.razorpay.secret, webhookSecret: E.razorpay.webhook, live: E.razorpay.id.startsWith('rzp_live') } : null, CASHFREE: E.cashfree.id ? { keyId: E.cashfree.id, secret: E.cashfree.secret, webhookSecret: '', live: E.cashfree.live } : null, MOCK: null };
const opened = (a: any): GatewayAccount => ({ keyId: a.keyId, secret: decrypt(a.secret), webhookSecret: a.webhookSecret ? decrypt(a.webhookSecret) : '', live: !!a.live });
export interface GatewayState { code: Gateway; enabled: boolean; name: string; order: number; account: GatewayAccount | null; source: 'PANEL' | 'ENV' | null; former: GatewayAccount[]; checkedAt?: Date; checkError?: string }
/** What is chosen in the panel; without that, what is in .env. Read each time, so that a change counts at once on every server. */
export async function state(): Promise<GatewayState[]> {
  const own: any[] = await PaymentGateways.find().lean();
  return GATEWAYS.map((code, n) => {
    const d = own.find((x) => x._id === code); const env = fromEnv[code]; const account = d?.account ? opened(d.account) : env; const allowed = code === 'MOCK' ? !config.production : !!account;
    return { code, enabled: allowed && (d ? d.enabled : code === 'MOCK' ? E.mock : !!env), name: d?.name || { RAZORPAY: 'UPI, card or net banking', CASHFREE: 'UPI, card or net banking', MOCK: 'Test payment, no money' }[code], order: d?.order ?? n, account, source: d?.account ? 'PANEL' as const : env ? 'ENV' as const : null, former: [...(d?.former ?? []).map(opened), ...(d?.account && env && env.keyId !== account!.keyId ? [env] : [])], checkedAt: d?.checkedAt, checkError: d?.checkError };
  }).sort((a, b) => Number(a.code === 'MOCK') - Number(b.code === 'MOCK') || a.order - b.order);
}
export const available = async () => (await state()).filter((g) => g.enabled);
/** The account that took this payment, also after other keys were entered. Payments from before this was noted belong to the account in .env. */
async function accountOf(p: { gateway: Gateway; gatewayKey?: string }): Promise<GatewayAccount> { const g = (await state()).find((x) => x.code === p.gateway)!; const all = [g.account, ...g.former].filter((a) => a !== null); const a = p.gatewayKey ? all.find((x) => x.keyId === p.gatewayKey) : fromEnv[p.gateway] ?? all[0]; if (!a) throw new GatewayError('The keys of the account that took this payment are missing'); return a; }
const same = (a: string, b: string) => { const [x, y] = [Buffer.from(a), Buffer.from(b)]; return x.length === y.length && timingSafeEqual(x, y); };
export class GatewayError extends Error { constructor(message: string, readonly status = 0) { super(message); } }
async function call(name: string, url: string, method: string, headers: Record<string, string>, body?: object) {
  let r: Response; try { r = await fetch(url, { method, headers: { 'content-type': 'application/json', ...headers }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(20_000) }); } catch { throw new GatewayError(`${name} cannot be reached. Please try again`); }
  const data: any = await r.json().catch(() => ({})); if (!r.ok) throw new GatewayError(`${name}: ${data.error?.description ?? data.message ?? r.status}`, r.status); return data;
}
const razor = (R: GatewayAccount, path: string, method = 'GET', body?: object) => call('Razorpay', `https://api.razorpay.com/v1${path}`, method, { authorization: `Basic ${Buffer.from(`${R.keyId}:${R.secret}`).toString('base64')}` }, body);
const cash = (C: GatewayAccount, path: string, method = 'GET', body?: object, key?: string) => call('Cashfree', `https://${C.live ? 'api' : 'sandbox'}.cashfree.com/pg${path}`, method, { 'x-client-id': C.keyId, 'x-client-secret': C.secret, 'x-api-version': '2025-01-01', ...(key ? { 'x-idempotency-key': key } : {}) }, body);

/** What the page or app of the patient needs to open the payment. */
export async function createOrder(g: Gateway, o: { paymentId: string; amountPaise: number; customer: { id: string; mobile?: string } }): Promise<{ orderId: string; checkout: object; gatewayKey?: string }> {
  const a = (await state()).find((x) => x.code === g)!.account!;
  if (g === 'RAZORPAY') { const x = await razor(a, '/orders', 'POST', { amount: o.amountPaise, currency: 'INR', receipt: o.paymentId }); return { orderId: x.id, checkout: { key: a.keyId, order_id: x.id, amount: o.amountPaise, currency: 'INR' }, gatewayKey: a.keyId }; }
  if (g === 'CASHFREE') { const x = await cash(a, '/orders', 'POST', { order_id: o.paymentId, order_amount: o.amountPaise / 100, order_currency: 'INR', customer_details: { customer_id: o.customer.id, customer_phone: (o.customer.mobile ?? '').replace(/^\+91/, '') || '9999999999' } }, o.paymentId); return { orderId: x.order_id, checkout: { payment_session_id: x.payment_session_id, mode: a.live ? 'production' : 'sandbox' }, gatewayKey: a.keyId }; }
  return { orderId: `mock_${randomUUID()}`, checkout: { test: true } };
}
/** Returns the id of the payment at the gateway, or null if it has not been paid. */
export async function verify(p: { gateway: Gateway; gatewayKey?: string; gatewayOrderId: string; amountPaise: number }, given: { paymentId?: string; signature?: string }): Promise<string | null> {
  if (p.gateway === 'MOCK') return given.signature === 'mock' && (await available()).some((g) => g.code === 'MOCK') ? `mockpay_${p.gatewayOrderId.slice(5)}` : null; const a = await accountOf(p);
  if (p.gateway === 'RAZORPAY') return given.paymentId && given.signature && same(given.signature, createHmac('sha256', a.secret).update(`${p.gatewayOrderId}|${given.paymentId}`).digest('hex')) ? given.paymentId : null;
  const list: any[] = await cash(a, `/orders/${encodeURIComponent(p.gatewayOrderId)}/payments`); const ok = list.find((x) => x.payment_status === 'SUCCESS' && Math.round(x.payment_amount * 100) === p.amountPaise); return ok ? String(ok.cf_payment_id) : null;
}
/** Asks the gateway what became of an order whose report never arrived. */
export async function lookup(p: { gateway: Gateway; gatewayKey?: string; gatewayOrderId: string; amountPaise: number }): Promise<string | null> {
  if (p.gateway === 'RAZORPAY') return ((await razor(await accountOf(p), `/orders/${encodeURIComponent(p.gatewayOrderId)}/payments`)).items ?? []).find((x: any) => x.status === 'captured' && x.amount === p.amountPaise)?.id ?? null;
  return p.gateway === 'CASHFREE' ? verify(p, {}) : null;
}
export async function refund(p: { gateway: Gateway; gatewayKey?: string; gatewayPaymentId: string; gatewayOrderId: string }, refundId: string, amountPaise: number): Promise<string> {
  if (p.gateway === 'RAZORPAY') return (await razor(await accountOf(p), `/payments/${p.gatewayPaymentId}/refund`, 'POST', { amount: amountPaise, receipt: refundId, notes: { refundId } })).id;
  if (p.gateway === 'CASHFREE') return (await cash(await accountOf(p), `/orders/${encodeURIComponent(p.gatewayOrderId)}/refunds`, 'POST', { refund_amount: amountPaise / 100, refund_id: refundId, refund_note: 'Hospital refund' }, refundId)).cf_refund_id;
  return `mockrefund_${refundId}`;
}
export interface Paid { eventId: string; orderId: string; paymentId: string; amountPaise: number }
/** Asks for something harmless, to see whether the keys are right. Moves no money. */
export async function tryAccount(g: Gateway, a: GatewayAccount) {
  try { if (g === 'RAZORPAY') await razor(a, '/orders?count=1'); else if (g === 'CASHFREE') await cash(a, '/orders/hms-connection-check'); }
  catch (e: any) { if (g === 'CASHFREE' && e.status === 404) return; /* "no such order": the keys are right */ if ([400, 401, 403].includes(e.status)) throw new GatewayError(`${g === 'RAZORPAY' ? 'Razorpay' : 'Cashfree'} does not accept these keys. Check both, and whether they are for ${a.live ? 'real' : 'test'} payments`, e.status); throw e; }
}
/** Checks the signature over the exact bytes received. undefined: not genuine. null: genuine, but not about a payment. */
export async function readWebhook(g: 'RAZORPAY' | 'CASHFREE', raw: Buffer, h: Record<string, unknown>): Promise<Paid | null | undefined> {
  const x = (await state()).find((s) => s.code === g)!; const all = [x.account, ...x.former].filter((a) => a !== null); // also a switched-off gateway reports payments that were begun before
  if (g === 'RAZORPAY') {
    const given = String(h['x-razorpay-signature'] ?? ''); if (!all.some((a) => a.webhookSecret && same(given, createHmac('sha256', a.webhookSecret).update(raw).digest('hex')))) return undefined;
    const b = JSON.parse(raw.toString()); const p = b.payload?.payment?.entity; return b.event === 'payment.captured' && p?.order_id && p.currency === 'INR' ? { eventId: String(h['x-razorpay-event-id'] ?? p.id), orderId: p.order_id, paymentId: p.id, amountPaise: p.amount } : null;
  }
  const at = String(h['x-webhook-timestamp'] ?? ''); if (Math.abs(Date.now() - Number(at)) > 86_400_000 || !all.some((a) => same(String(h['x-webhook-signature'] ?? ''), createHmac('sha256', a.secret).update(at).update(raw).digest('base64')))) return undefined;
  const b = JSON.parse(raw.toString()); const p = b.data?.payment; return b.type === 'PAYMENT_SUCCESS_WEBHOOK' && p?.payment_status === 'SUCCESS' && p.payment_currency === 'INR' ? { eventId: `${p.cf_payment_id}-success`, orderId: b.data.order.order_id, paymentId: String(p.cf_payment_id), amountPaise: Math.round(p.payment_amount * 100) } : null;
}
