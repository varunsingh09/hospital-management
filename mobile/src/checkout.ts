/** The payment page of the gateway. Card and UPI details never pass through this app. */
import { HOSPITAL } from './config';
import { c } from './ui';
import { COMMON } from './text/common';
import { TEXT } from './text/checkout';
export const usable = (g: string) => g !== 'CASHFREE'; // Cashfree works on the website; in the phone app Razorpay is used
export async function pay(gateway: string, checkout: any, mobile: string): Promise<{ paymentId?: string; signature?: string }> {
  if (gateway === 'MOCK') return { signature: 'mock' };
  const { default: Razorpay } = await import('react-native-razorpay');
  try { const r: any = await Razorpay.open({ ...checkout, name: HOSPITAL, description: COMMON.hospitalBill, prefill: { contact: mobile }, theme: { color: c.brand } }); return { paymentId: r.razorpay_payment_id, signature: r.razorpay_signature }; } catch (e: any) { throw new Error(TEXT.thePaymentWasNotCompletedIf); }
}
