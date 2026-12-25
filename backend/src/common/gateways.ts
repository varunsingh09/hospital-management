/** Online payments. The amount always comes from the invoice on this server; a payment counts only after a signature or the gateway itself confirms it. */
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { config } from '../config.js';
export type Gateway = 'RAZORPAY' | 'CASHFREE' | 'MOCK';
const { razorpay: R, cashfree: C, mock } = config.payments;
export const available = (): Gateway[] => [...(R.id ? ['RAZORPAY' as const] : []), ...(C.id ? ['CASHFREE' as const] : []), ...(mock ? ['MOCK' as const] : [])];
const same = (a: string, b: string) => { const [x, y] = [Buffer.from(a), Buffer.from(b)]; return x.length === y.length && timingSafeEqual(x, y); };
export class GatewayError extends Error {}
async function call(name: string, url: string, method: string, headers: Record<string, string>, body?: object) {
  let r: Response; try { r = await fetch(url, { method, headers: { 'content-type': 'application/json', ...headers }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(20_000) }); } catch { throw new GatewayError(`${name} cannot be reached. Please try again`); }
  const data: any = await r.json().catch(() => ({})); if (!r.ok) throw new GatewayError(`${name}: ${data.error?.description ?? data.message ?? r.status}`); return data;
}
const razor = (path: string, method = 'GET', body?: object) => call('Razorpay', `https://api.razorpay.com/v1${path}`, method, { authorization: `Basic ${Buffer.from(`${R.id}:${R.secret}`).toString('base64')}` }, body);
const cash = (path: string, method = 'GET', body?: object, key?: string) => call('Cashfree', `https://${C.live ? 'api' : 'sandbox'}.cashfree.com/pg${path}`, method, { 'x-client-id': C.id, 'x-client-secret': C.secret, 'x-api-version': '2025-01-01', ...(key ? { 'x-idempotency-key': key } : {}) }, body);

/** What the page or app of the patient needs to open the payment. */
export async function createOrder(g: Gateway, o: { paymentId: string; amountPaise: number; customer: { id: string; mobile?: string } }): Promise<{ orderId: string; checkout: object }> {
  if (g === 'RAZORPAY') { const x = await razor('/orders', 'POST', { amount: o.amountPaise, currency: 'INR', receipt: o.paymentId }); return { orderId: x.id, checkout: { key: R.id, order_id: x.id, amount: o.amountPaise, currency: 'INR' } }; }
  if (g === 'CASHFREE') { const x = await cash('/orders', 'POST', { order_id: o.paymentId, order_amount: o.amountPaise / 100, order_currency: 'INR', customer_details: { customer_id: o.customer.id, customer_phone: (o.customer.mobile ?? '').replace(/^\+91/, '') || '9999999999' } }, o.paymentId); return { orderId: x.order_id, checkout: { payment_session_id: x.payment_session_id, mode: C.live ? 'production' : 'sandbox' } }; }
  return { orderId: `mock_${randomUUID()}`, checkout: { test: true } };
}
/** Returns the id of the payment at the gateway, or null if it has not been paid. */
export async function verify(p: { gateway: Gateway; gatewayOrderId: string; amountPaise: number }, given: { paymentId?: string; signature?: string }): Promise<string | null> {
  if (p.gateway === 'RAZORPAY') return given.paymentId && given.signature && same(given.signature, createHmac('sha256', R.secret).update(`${p.gatewayOrderId}|${given.paymentId}`).digest('hex')) ? given.paymentId : null;
  if (p.gateway === 'CASHFREE') { const list: any[] = await cash(`/orders/${encodeURIComponent(p.gatewayOrderId)}/payments`); const ok = list.find((x) => x.payment_status === 'SUCCESS' && Math.round(x.payment_amount * 100) === p.amountPaise); return ok ? String(ok.cf_payment_id) : null; }
  return mock && given.signature === 'mock' ? `mockpay_${p.gatewayOrderId.slice(5)}` : null;
}
/** Asks the gateway what became of an order whose report never arrived. */
export async function lookup(p: { gateway: Gateway; gatewayOrderId: string; amountPaise: number }): Promise<string | null> {
  if (p.gateway === 'RAZORPAY') return ((await razor(`/orders/${encodeURIComponent(p.gatewayOrderId)}/payments`)).items ?? []).find((x: any) => x.status === 'captured' && x.amount === p.amountPaise)?.id ?? null;
  return p.gateway === 'CASHFREE' ? verify(p, {}) : null;
}
export async function refund(p: { gateway: Gateway; gatewayPaymentId: string; gatewayOrderId: string }, refundId: string, amountPaise: number): Promise<string> {
  if (p.gateway === 'RAZORPAY') return (await razor(`/payments/${p.gatewayPaymentId}/refund`, 'POST', { amount: amountPaise, receipt: refundId, notes: { refundId } })).id;
  if (p.gateway === 'CASHFREE') return (await cash(`/orders/${encodeURIComponent(p.gatewayOrderId)}/refunds`, 'POST', { refund_amount: amountPaise / 100, refund_id: refundId, refund_note: 'Hospital refund' }, refundId)).cf_refund_id;
  return `mockrefund_${refundId}`;
}
export interface Paid { eventId: string; orderId: string; paymentId: string; amountPaise: number }
/** Checks the signature over the exact bytes received. undefined: not genuine. null: genuine, but not about a payment. */
export function readWebhook(g: 'RAZORPAY' | 'CASHFREE', raw: Buffer, h: Record<string, unknown>): Paid | null | undefined {
  if (g === 'RAZORPAY') {
    if (!R.webhook || !same(String(h['x-razorpay-signature'] ?? ''), createHmac('sha256', R.webhook).update(raw).digest('hex'))) return undefined;
    const b = JSON.parse(raw.toString()); const p = b.payload?.payment?.entity; return b.event === 'payment.captured' && p?.order_id && p.currency === 'INR' ? { eventId: String(h['x-razorpay-event-id'] ?? p.id), orderId: p.order_id, paymentId: p.id, amountPaise: p.amount } : null;
  }
  const at = String(h['x-webhook-timestamp'] ?? ''); if (!C.secret || Math.abs(Date.now() - Number(at)) > 86_400_000 || !same(String(h['x-webhook-signature'] ?? ''), createHmac('sha256', C.secret).update(at).update(raw).digest('base64'))) return undefined;
  const b = JSON.parse(raw.toString()); const p = b.data?.payment; return b.type === 'PAYMENT_SUCCESS_WEBHOOK' && p?.payment_status === 'SUCCESS' && p.payment_currency === 'INR' ? { eventId: `${p.cf_payment_id}-success`, orderId: b.data.order.order_id, paymentId: String(p.cf_payment_id), amountPaise: Math.round(p.payment_amount * 100) } : null;
}
