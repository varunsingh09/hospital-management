import { brand } from './brand';
import { HOSPITAL } from './config';
import { COMMON } from './text/common';
import { TEXT } from './text/checkout-web';
export const usable = (_g: string) => true;
const load = (src: string) => new Promise<void>((ok, no) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error(TEXT.thePaymentPageCouldNotBe)); document.head.append(s); });
export async function pay(gateway: string, checkout: any, mobile: string): Promise<{ paymentId?: string; signature?: string }> {
  if (gateway === 'MOCK') return { signature: 'mock' };
  if (gateway === 'CASHFREE') { await load('https://sdk.cashfree.com/js/v3/cashfree.js'); const r = await (window as any).Cashfree({ mode: checkout.mode }).checkout({ paymentSessionId: checkout.payment_session_id, redirectTarget: '_modal' }); if (r?.error) throw new Error(TEXT.thePaymentWasNotCompleted); return {}; }
  await load('https://checkout.razorpay.com/v1/checkout.js');
  return new Promise((ok, no) => new (window as any).Razorpay({ ...checkout, name: HOSPITAL, description: COMMON.hospitalBill, prefill: { contact: mobile }, theme: { color: brand.color }, handler: (r: any) => ok({ paymentId: r.razorpay_payment_id, signature: r.razorpay_signature }), modal: { ondismiss: () => no(new Error(TEXT.thePaymentWasNotCompleted)) } }).open());
}
