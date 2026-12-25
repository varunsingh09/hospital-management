/** The providers that carry a message out of the house. Nothing here knows about patients. */
import { createTransport, Transporter } from 'nodemailer';
import { config } from '../config.js';
import { mask, screenOnly } from './log.js';

const m = config.messages;
/** permanent: trying again cannot help (wrong number, no template). Everything else is tried again. */
export class SendError extends Error { constructor(message: string, readonly permanent = false) { super(mask(message).slice(0, 400)); } }
export interface Outgoing { to: string; title: string; text: string; html?: string; vars: Record<string, string>; order: string[]; smsTemplateId?: string; whatsappTemplate?: string; whatsappLanguage?: string }
export const provider = { EMAIL: m.email, SMS: m.sms, WHATSAPP: m.whatsapp } as const;
export type Outside = keyof typeof provider;
export const isOn = (c: Outside) => provider[c] !== 'off';
const real = (c: Outside) => !['off', 'console'].includes(provider[c]);
/** A test system with a real provider reaches only the people on its list. */
export const mayReach = (c: Outside, to: string) => config.production || !real(c) || m.onlyTo.includes(to.toLowerCase());

async function post(name: string, url: string, headers: Record<string, string>, body: string) {
  let r: Response; let text = '';
  try { r = await fetch(url, { method: 'POST', headers, body, signal: AbortSignal.timeout(15_000) }); text = await r.text(); } catch (e: any) { throw new SendError(`${name} cannot be reached: ${e?.cause?.code ?? e?.name ?? 'error'}`); }
  let data: any = {}; try { data = JSON.parse(text); } catch { /* not JSON */ }
  return { ok: r.ok, status: r.status, data };
}
const digits = (mobile: string) => mobile.replace(/\D/g, '');
/** One line, no long gaps: providers refuse anything else inside a template. */
const flat = (v: string) => v.replace(/\s+/g, ' ').trim().slice(0, 900) || '-';

async function msg91(o: Outgoing) {
  if (!o.smsTemplateId) throw new SendError('No SMS template id is entered for this message (panel, Messages)', true);
  const vars = Object.fromEntries(o.order.map((k) => [k, flat(o.vars[k] ?? '')]));
  const r = await post('MSG91', 'https://control.msg91.com/api/v5/flow', { authkey: m.msg91.key, 'content-type': 'application/json', accept: 'application/json' }, JSON.stringify({ template_id: o.smsTemplateId, ...(m.msg91.sender ? { sender: m.msg91.sender } : {}), short_url: '0', recipients: [{ mobiles: digits(o.to), ...vars }] }));
  if (!r.ok || r.data.type === 'error') throw new SendError(`MSG91 ${r.status}: ${r.data.message ?? 'refused'}`, r.status === 400 || r.status === 404);
  return r.data.message ? String(r.data.message) : undefined;
}
async function twilio(o: Outgoing) {
  const { account, token, from } = m.twilio;
  const r = await post('Twilio', `https://api.twilio.com/2010-04-01/Accounts/${account}/Messages.json`, { authorization: `Basic ${Buffer.from(`${account}:${token}`).toString('base64')}`, 'content-type': 'application/x-www-form-urlencoded' }, new URLSearchParams({ To: o.to, Body: o.text, ...(from.startsWith('MG') ? { MessagingServiceSid: from } : { From: from }) }).toString());
  if (!r.ok) throw new SendError(`Twilio ${r.data.code ?? r.status}: ${r.data.message ?? 'refused'}`, r.status === 400);
  return r.data.sid as string;
}
async function meta(o: Outgoing) {
  if (!o.whatsappTemplate) throw new SendError('No approved WhatsApp template is entered for this message (panel, Messages)', true);
  const parameters = o.order.map((k) => ({ type: 'text', text: flat(o.vars[k] ?? '') }));
  const r = await post('WhatsApp', `https://graph.facebook.com/${m.meta.version}/${m.meta.phoneId}/messages`, { authorization: `Bearer ${m.meta.token}`, 'content-type': 'application/json' },
    JSON.stringify({ messaging_product: 'whatsapp', recipient_type: 'individual', to: digits(o.to), type: 'template', template: { name: o.whatsappTemplate, language: { code: o.whatsappLanguage || 'en' }, ...(parameters.length ? { components: [{ type: 'body', parameters }] } : {}) } }));
  if (!r.ok) { const e = r.data.error ?? {}; const wait = [4, 80007, 130429, 131048, 131056, 190].includes(e.code); throw new SendError(`WhatsApp ${e.code ?? r.status}: ${e.message ?? 'refused'}`, !wait && [400, 404].includes(r.status)); }
  return r.data.messages?.[0]?.id as string;
}
let mail: Transporter | null = null;
async function smtp(o: Outgoing) {
  const { host, port, user, password, from } = m.smtp;
  mail ??= createTransport({ host, port, secure: port === 465, requireTLS: port !== 465 && config.production, auth: user ? { user, pass: password } : undefined, pool: true, maxConnections: 3, connectionTimeout: 15_000, greetingTimeout: 15_000, socketTimeout: 30_000 });
  try { return (await mail.sendMail({ from, to: { name: '', address: o.to }, subject: o.title.replace(/[\r\n]+/g, ' '), text: o.text, html: o.html, headers: { 'Auto-Submitted': 'auto-generated' } })).messageId as string; }
  catch (e: any) { throw new SendError(`Email: ${e?.response ?? e?.code ?? e?.message}`, e?.code === 'EENVELOPE' && e?.responseCode >= 500); }
}
export const closeMail = () => { mail?.close(); mail = null; };

/** Hands a message over. Returns the provider's number for it. */
export async function deliver(channel: Outside, o: Outgoing): Promise<string | undefined> {
  const p = provider[channel];
  if (p === 'console') { screenOnly(`TEST ${channel === 'WHATSAPP' ? 'WhatsApp' : channel === 'SMS' ? 'SMS' : 'email'} to ${o.to}: ${channel === 'EMAIL' ? `${o.title}\n${o.text}` : o.text}`); return undefined; }
  if (p === 'msg91') return msg91(o); if (p === 'twilio') return twilio(o); if (p === 'meta') return meta(o); if (p === 'smtp') return smtp(o);
  throw new SendError('This channel is off', true);
}
