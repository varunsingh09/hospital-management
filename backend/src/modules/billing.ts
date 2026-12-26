/** Charges from all modules, invoices with GST, payments at the desk and online, advances, refunds. Amounts are whole paise and always worked out here. */
import { BadRequestException, Body, ConflictException, Controller, ForbiddenException, Get, Headers, HttpCode, HttpException, Logger, NotFoundException, Param, Post, Query, RawBodyRequest, Req, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiExcludeEndpoint, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { createHash } from 'node:crypto';
import type { ClientSession } from 'mongoose';
import mongoose from 'mongoose';
import PDFDocument from 'pdfkit';
import { letterhead } from '../common/brand.js';
import { available, createOrder, Gateway, GatewayError, lookup, readWebhook, refund, verify } from '../common/gateways.js';
import { Int, OneOf, PageQuery, Str, Strs } from '../common/fields.js';
import { sorted } from '../common/sorting.js';
import { audit, Caller, Can, IdParam, Limit, Me, PatientOnly, Public } from '../common/http.js';
import { changed } from '../common/live.js';
import { dateText, dayOf, plusDays, start } from '../common/time.js';
import { Admissions, BedStays, Beds, InvoiceItems, Invoices, nextNumber, numbered, out, Patients, Payments, Refunds, Services, tx, Users, Wards, WebhookEvents } from '../models/index.js';
import { patientOr404 } from './access.js';
import { notify, patientTarget } from './notifications.js';

const ID = /^[0-9a-f]{24}$/; const log = new Logger('Billing');
const rupees = (paise: number) => `Rs. ${(paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
/** Tax on top of the price. */
function line(x: { unitPaise: number; quantity: number; discountPaise?: number; gstBps?: number }) { const gross = Math.round(x.unitPaise * x.quantity); const discountPaise = x.discountPaise ?? 0; const taxablePaise = gross - discountPaise; const taxPaise = Math.round((taxablePaise * (x.gstBps ?? 0)) / 10_000); return { unitPaise: x.unitPaise, quantity: x.quantity, discountPaise, gstBps: x.gstBps ?? 0, taxablePaise, taxPaise, totalPaise: taxablePaise + taxPaise }; }
export interface Charge { patientId: unknown; encounterId?: unknown; admissionId?: unknown; kind: string; description: string; unitPaise: number; quantity?: number; gstBps?: number; referenceId?: unknown; serviceDay?: string; fixed?: ReturnType<typeof line> }
/** A module reports a charge. The same source (referenceId) can never be charged twice. */
export async function charge(c: Charge, by: string, session?: ClientSession) {
  const { unitPaise, quantity = 1, gstBps, fixed, ...rest } = c; const admissionId = c.admissionId ?? ((await Admissions.findOne({ patientId: c.patientId, open: true }, '_id').session(session ?? null).lean()) as any)?._id;
  if (c.referenceId && await InvoiceItems.exists({ kind: c.kind, referenceId: c.referenceId }).session(session ?? null)) return; await InvoiceItems.create([{ ...rest, admissionId, ...(fixed ?? line({ unitPaise, quantity, gstBps })), addedBy: by }], { session });
}
export const uncharge = (kind: string, referenceId: unknown, reason: string, session?: ClientSession) => InvoiceItems.updateOne({ kind, referenceId, invoiceId: null, cancelledAt: null }, { cancelledAt: new Date(), cancelReason: reason }, { session });
/** One charge for each day, for the bed in which the night was spent. The day of discharge is free, unless it is also the day of admission. */
export async function chargeBeds(a: any, by: string, session?: ClientSession) {
  const stays: any[] = await BedStays.find({ admissionId: a._id }).sort({ from: 1 }).session(session ?? null).lean(); const first = dayOf(a.admittedAt); const last = dayOf(a.dischargedAt ?? new Date()); if (!stays.length) return;
  const days: string[] = []; for (let d = first; d < last; d = plusDays(d, 1)) days.push(d); if (!days.length && a.dischargedAt) days.push(first);
  const [beds, wards]: any[] = await Promise.all([Beds.find({ _id: { $in: stays.map((s) => s.bedId) } }, 'number').lean(), Wards.find({ _id: { $in: stays.map((s) => s.wardId) } }, 'name').lean()]);
  for (const day of days) { const night = start(plusDays(day, 1)); const s = [...stays].reverse().find((x) => x.from < night) ?? stays[0]; const referenceId = createHash('sha256').update(`bed:${a._id}:${day}`).digest('hex').slice(0, 24);
    await charge({ patientId: a.patientId, admissionId: a._id, encounterId: a.encounterId, kind: 'BED', description: `${wards.find((w: any) => String(w._id) === String(s.wardId))?.name}, bed ${beds.find((b: any) => String(b._id) === String(s.bedId))?.number}, ${dateText(start(day))}`, unitPaise: s.dailyRatePaise, referenceId, serviceDay: day }, by, session).catch((e) => { if (e?.code !== 11000) throw e; }); }
}
const due = (i: any) => (i.status === 'CANCELLED' || i.kind === 'CREDIT_NOTE' ? 0 : i.totalPaise - i.paidPaise - i.depositPaise);
const OPEN = { invoiceId: null, cancelledAt: null };
/** Advance payments that have not been used or paid back. */
async function advance(patientId: unknown, s?: ClientSession): Promise<number> {
  const oid = new mongoose.Types.ObjectId(String(patientId)); const sum = async (m: any, match: object, field: object | string) => ((await m.aggregate([{ $match: { patientId: oid, ...match } }, { $group: { _id: null, n: { $sum: field } } }]).session(s ?? null))[0]?.n ?? 0) as number;
  return await sum(Payments, { purpose: 'DEPOSIT', status: 'PAID' }, { $subtract: ['$amountPaise', '$refundedPaise'] }) - await sum(Invoices, { status: { $ne: 'CANCELLED' } }, '$depositPaise');
}
export async function account(patientId: string, by: string) {
  const a: any = await Admissions.findOne({ patientId, open: true }).lean(); if (a) await chargeBeds(a, by);
  const [items, invoices, payments, refunds, advancePaise] = await Promise.all([InvoiceItems.find({ patientId, ...OPEN }).sort({ createdAt: 1 }).lean(), Invoices.find({ patientId }).sort({ issuedAt: -1 }).lean() as any, Payments.find({ patientId, status: 'PAID' }, '-checkout').sort({ paidAt: -1 }).lean(), Refunds.find({ patientId }).sort({ createdAt: -1 }).lean(), advance(patientId)]);
  const openPaise = items.reduce((n: number, i: any) => n + i.totalPaise, 0); const duePaise = invoices.reduce((n: number, i: any) => n + due(i), 0);
  return { openPaise, duePaise, advancePaise, balancePaise: openPaise + duePaise - advancePaise, items: out(items), invoices: invoices.map((i: any) => ({ ...out(i), duePaise: due(i) })), payments: out(payments), refunds: out(refunds) };
}
/** Adds money to an invoice only as long as something is due. Two payments at the same moment cannot pay it twice. */
async function credit(invoiceId: unknown, field: 'paidPaise' | 'depositPaise', amount: number, s: ClientSession) {
  const i: any = await Invoices.findOneAndUpdate({ _id: invoiceId, kind: 'INVOICE', status: { $in: ['ISSUED', 'PARTLY_PAID'] }, $expr: { $lte: [{ $add: ['$paidPaise', '$depositPaise', amount] }, '$totalPaise'] } }, { $inc: { [field]: amount } }, { session: s, returnDocument: 'after' }).lean();
  if (!i) throw new ConflictException('This is more than what is still to be paid'); await Invoices.updateOne({ _id: invoiceId }, { status: due(i) === 0 ? 'PAID' : 'PARTLY_PAID' }, { session: s });
}
async function receive(me: Caller | null, x: { patientId: unknown; invoiceId?: unknown; method: string; amountPaise: number; reference?: string; key: string }, s: ClientSession) {
  if (x.invoiceId) await credit(x.invoiceId, 'paidPaise', x.amountPaise, s);
  const [p] = await Payments.create([{ receiptNumber: await numbered('RC', s), patientId: x.patientId, invoiceId: x.invoiceId, purpose: x.invoiceId ? 'INVOICE' : 'DEPOSIT', method: x.method, amountPaise: x.amountPaise, status: 'PAID', idempotencyKey: x.key, reference: x.reference, receivedBy: me?.id, paidAt: new Date() }], { session: s });
  await audit(me, 'payment.receive', { patientId: x.patientId, targetId: p._id, data: { amountPaise: x.amountPaise, method: x.method, receipt: p.receiptNumber } }, s); if (x.method !== 'INSURANCE') await notify('PAYMENT_RECEIVED', [patientTarget(await Patients.findById(x.patientId).session(s).lean())], { amount: rupees(x.amountPaise), receipt: p.receiptNumber }, { session: s }); return p;
}
export { receive };
/** The gateway has confirmed: counts once, also if app, webhook and a second webhook report it. */
async function settle(paymentId: unknown, gatewayPaymentId: string) {
  return tx(async (s) => {
    const p: any = await Payments.findOneAndUpdate({ _id: paymentId, status: { $ne: 'PAID' } }, { status: 'PAID', gatewayPaymentId, paidAt: new Date() }, { session: s, returnDocument: 'after' }).lean(); if (!p) return Payments.findById(paymentId).session(s).lean() as any;
    // The bill may have been paid at the desk in the meantime. The money has arrived, so it is kept as an advance.
    let purpose = p.purpose; if (p.invoiceId) { try { await credit(p.invoiceId, 'paidPaise', p.amountPaise, s); } catch (e) { if (!(e instanceof ConflictException)) throw e; purpose = 'DEPOSIT'; } }
    const receiptNumber = await numbered('RC', s); await Payments.updateOne({ _id: p._id }, { receiptNumber, purpose, ...(purpose === 'DEPOSIT' ? { $unset: { invoiceId: 1 } } : {}) }, { session: s }); await audit(null, 'payment.online', { patientId: p.patientId, targetId: p._id, data: { amountPaise: p.amountPaise, gateway: p.gateway } }, s);
    await notify('PAYMENT_RECEIVED', [patientTarget(await Patients.findById(p.patientId).session(s).lean())], { amount: rupees(p.amountPaise), receipt: receiptNumber }, { session: s }); return { ...p, receiptNumber, purpose };
  });
}

/** Money that the gateway has and this system does not know about: app closed, webhook lost. Every open payment of the last three days is asked for. */
export async function reconcile() {
  const open: any[] = await Payments.find({ status: { $ne: 'PAID' }, gateway: { $in: ['RAZORPAY', 'CASHFREE'] }, createdAt: { $gt: new Date(Date.now() - 3 * 86_400_000), $lt: new Date(Date.now() - 300_000) } }).limit(500).lean(); let found = 0; const problems: string[] = [];
  for (const p of open) try { const id = await lookup(p); if (id) { await settle(p._id, id); found++; } } catch (e: any) { problems.push(e.message); } if (found) { log.warn(`${found} online payments were found by the check with the gateway`); changed('billing'); } if (problems.length) log.error(`${problems.length} payments could not be checked: ${problems[0]}`); return { checked: open.length, found, failed: problems.length };
}

class NewItem { @Str({ pattern: ID }) patientId: string; @Str({ pattern: ID }) serviceId: string; @Int({ optional: true, min: 1, max: 1000 }) quantity = 1; }
class Because { @Str({ min: 3, max: 300 }) reason: string; }
class Discount extends Because { @Int({ min: 0, max: 1_000_000_000 }) discountPaise: number; }
class NewInvoice { @Str({ pattern: ID }) patientId: string; @Strs({ optional: true, description: 'Ids of charges. Empty: all open ones' }) itemIds?: string[]; @Str({ optional: true, min: 0, max: 15, pattern: /^$|^\d{2}[A-Z]{5}\d{4}[A-Z][0-9A-Z]Z[0-9A-Z]$/, description: 'GSTIN of the payer, if a company pays' }) gstin?: string; }
class NewPayment { @Str({ pattern: ID }) patientId: string; @Str({ optional: true, pattern: ID, description: 'Empty: advance payment' }) invoiceId?: string; @OneOf(['CASH', 'CARD', 'UPI', 'NET_BANKING', 'CHEQUE']) method: string; @Int({ min: 1, max: 1_000_000_000 }) amountPaise: number; @Str({ optional: true, min: 0, max: 100, description: 'Number on the slip of the card machine, UPI reference. Never a card number' }) reference?: string; @Str({ pattern: /^[\w-]{8,80}$/, description: 'Any unique text. Repeating the request with the same key never takes the money twice' }) key: string; }
class NewRefund extends Because { @Str({ pattern: ID }) paymentId: string; @Int({ min: 1, max: 1_000_000_000 }) amountPaise: number; }
class Decision { @OneOf(['APPROVE', 'REJECT']) decision: string; }
class InvoiceSearch extends PageQuery { @OneOf(['ISSUED', 'PARTLY_PAID', 'PAID', 'CANCELLED'], { optional: true }) status?: string; @Str({ optional: true, max: 30, description: 'Invoice number' }) q?: string; @OneOf(['true'], { optional: true, description: 'Only those with something to pay' }) due?: string; }
class StartPayment { @Str({ pattern: ID }) invoiceId: string; @OneOf(['RAZORPAY', 'CASHFREE', 'MOCK']) gateway: Gateway; }
class VerifyPayment { @Str({ optional: true, max: 200 }) paymentId?: string; @Str({ optional: true, max: 300 }) signature?: string; }

async function pdf(i: any, res: Response) {
  const doc = new PDFDocument({ size: 'A4', margin: 50, info: { Title: i.number } }); const note = i.kind === 'CREDIT_NOTE'; res.set({ 'content-type': 'application/pdf', 'content-disposition': `attachment; filename="${i.number}.pdf"` }); doc.pipe(res); const h = await letterhead(doc);
  doc.font('Helvetica-Bold').fontSize(14).text(note ? 'Credit note' : h.gstin && i.taxablePaise && (i.cgstPaise || i.igstPaise) ? 'Tax invoice' : h.gstin ? 'Bill of supply' : 'Bill').font('Helvetica').fontSize(10);
  doc.text(`Number: ${i.number}`).text(`Date: ${dateText(i.issuedAt)}`).text(`Patient: ${i.billedTo.name}, UHID ${i.billedTo.uhid}`); if (i.billedTo.address) doc.text(i.billedTo.address); if (i.billedTo.gstin) doc.text(`GSTIN ${i.billedTo.gstin}`); if (i.reason) doc.text(`Reason: ${i.reason}`); doc.moveDown();
  const cols = [50, 300, 345, 415, 480]; const row = (c: string[], bold = false) => { if (doc.y > 740) doc.addPage(); const y = doc.y; doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(9); const hgt = Math.max(11, doc.heightOfString(c[0], { width: 245 })); c.forEach((t, k) => doc.text(t, cols[k], y, { width: k === 0 ? 245 : 65, align: k === 0 ? 'left' : 'right' })); doc.y = y + hgt + 5; doc.x = 50; }; const n = (p: number) => (p / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 });
  row(['Item', 'Qty', 'Price', 'GST', 'Total'], true); for (const l of i.lines) row([l.description, String(l.quantity), n(l.unitPaise), l.gstBps ? `${l.gstBps / 100}%` : '-', n(l.totalPaise)]); doc.moveDown(0.5);
  const total = (l: string, p: number, bold = false) => { if (p || bold) row(['', '', '', l, n(p)], bold); }; total('Discount', -i.lines.reduce((s: number, l: any) => s + l.discountPaise, 0)); total('Taxable', i.taxablePaise); total('CGST', i.cgstPaise); total('SGST', i.sgstPaise); total('Rounding', i.roundOffPaise); total('Total Rs.', i.totalPaise, true); if (!note) { total('Advance', -i.depositPaise); total('Paid', -i.paidPaise); total('To pay Rs.', due(i), true); }
  if (i.status === 'CANCELLED') doc.moveDown().fontSize(14).text('CANCELLED', 50); doc.moveDown(2).font('Helvetica').fontSize(8).text(`Made by computer for ${h.name}. Amounts in Indian rupees.`, 50); doc.end();
}

@ApiTags('Billing') @ApiBearerAuth() @Controller()
export class BillingController {
  @Can('billing.read') @Get('billing/patients/:id') @ApiOperation({ summary: 'Account of a patient: open charges, invoices, payments, advance' }) async one(@Me() me: Caller, @IdParam() id: string) { const p = await patientOr404(id); return { patient: { id, uhid: p.uhid, name: p.name, mobile: p.mobile }, ...(await account(id, me.id)) }; }
  @Can('billing.write') @Get('billing/services') @ApiOperation({ summary: 'Price list, for choosing a charge' }) async prices() { return out(await Services.find({ active: true }, 'code name kind pricePaise gstBps').sort({ name: 1 }).limit(2000).lean()); }
  @Can('billing.write') @Post('billing/items') @ApiOperation({ summary: 'Charge a service from the price list' })
  async add(@Me() me: Caller, @Body() b: NewItem) { await patientOr404(b.patientId); const s: any = await Services.findOne({ _id: b.serviceId, active: true }).lean(); if (!s) throw new BadRequestException('This service is not offered'); await charge({ patientId: b.patientId, kind: s.kind, description: s.name, unitPaise: s.pricePaise, quantity: b.quantity, gstBps: s.gstBps }, me.id); await audit(me, 'billing.charge', { patientId: b.patientId, data: { service: s.code, quantity: b.quantity } }); changed('billing'); return { added: true }; }
  @Can('billing.write') @Post('billing/items/:id/cancel') @HttpCode(204) @ApiOperation({ summary: 'Take back a charge that is not on an invoice yet' })
  async drop(@Me() me: Caller, @IdParam() id: string, @Body() b: Because) { const i: any = await InvoiceItems.findOneAndUpdate({ _id: id, ...OPEN }, { cancelledAt: new Date(), cancelReason: b.reason }).lean(); if (!i) throw new ConflictException('This charge is on an invoice or cancelled already'); await audit(me, 'billing.charge_cancel', { patientId: i.patientId, targetId: id, data: { ...b, description: i.description, totalPaise: i.totalPaise } }); changed('billing'); }
  @Can('refunds.approve') @Post('billing/items/:id/discount') @HttpCode(204) @ApiOperation({ summary: 'Discount on an open charge' })
  async discount(@Me() me: Caller, @IdParam() id: string, @Body() b: Discount) { const i: any = await InvoiceItems.findOne({ _id: id, ...OPEN }).lean(); if (!i) throw new ConflictException('This charge is on an invoice or cancelled already'); const l = line({ ...i, discountPaise: b.discountPaise }); if (l.taxablePaise < 0) throw new BadRequestException('The discount is higher than the price'); if (!(await InvoiceItems.updateOne({ _id: id, ...OPEN }, { ...l, discountReason: b.reason })).modifiedCount) throw new ConflictException('This charge was just put on an invoice'); await audit(me, 'billing.discount', { patientId: i.patientId, targetId: id, data: b }); changed('billing'); }

  @Can('billing.read') @Get('invoices') @ApiOperation({ summary: 'Invoices, newest first' })
  async invoices(@Query() q: InvoiceSearch) { const f: any = { ...(q.status ? { status: q.status } : {}), ...(q.due ? { kind: 'INVOICE', status: { $in: ['ISSUED', 'PARTLY_PAID'] } } : {}), ...(q.q ? { number: q.q.trim().toUpperCase() } : {}) }; const [items, total] = await Promise.all([sorted(Invoices, f, q, { number: 'number', issuedAt: 'issuedAt', patient: { value: '$billedTo.name' }, total: 'totalPaise', due: { value: { $cond: [{ $or: [{ $eq: ['$status', 'CANCELLED'] }, { $eq: ['$kind', 'CREDIT_NOTE'] }] }, 0, { $subtract: ['$totalPaise', { $add: ['$paidPaise', '$depositPaise'] }] }] } }, status: 'status' }, () => Invoices.find(f, '-lines').sort({ issuedAt: -1 }).skip(q.offset).limit(q.limit).lean(), '-lines'), Invoices.countDocuments(f)]); return { items: items.map((i: any) => ({ ...out(i), duePaise: due(i) })), total }; }
  @Can('billing.read') @Get('invoices/:id') @ApiOperation({ summary: 'One invoice' }) async invoice(@IdParam() id: string) { const i: any = await Invoices.findById(id).lean(); if (!i) throw new NotFoundException('Invoice not found'); return { ...out(i), duePaise: due(i) }; }
  @Can('billing.read') @Get('invoices/:id/pdf') @ApiOperation({ summary: 'Invoice as PDF' }) async file(@IdParam() id: string, @Res() res: Response) { const i: any = await Invoices.findById(id).lean(); if (!i) throw new NotFoundException('Invoice not found'); await pdf(i, res); }
  @Can('billing.write') @Post('invoices') @ApiOperation({ summary: 'Issue an invoice for open charges. It gets the next number and never changes afterwards' })
  async issue(@Me() me: Caller, @Body() b: NewInvoice) {
    const p = await patientOr404(b.patientId); if (b.itemIds?.some((x) => !ID.test(x))) throw new BadRequestException('Not a valid id'); const stay: any = await Admissions.findOne({ patientId: p._id }).sort({ admittedAt: -1 }).lean(); if (stay) await chargeBeds(stay, me.id);
    const id = await tx(async (s) => {
      const items: any[] = await InvoiceItems.find({ patientId: p._id, ...OPEN, ...(b.itemIds?.length ? { _id: { $in: b.itemIds } } : {}) }).sort({ createdAt: 1 }).session(s).lean(); if (!items.length) throw new BadRequestException('There is nothing to put on an invoice'); if (b.itemIds?.length && items.length !== new Set(b.itemIds).size) throw new ConflictException('Some of these charges are on an invoice already. Reload and try again');
      const sum = (k: string) => items.reduce((n, i) => n + i[k], 0); const tax = sum('taxPaise'); const cgst = Math.floor(tax / 2); const exact = sum('totalPaise'); const total = Math.round(exact / 100) * 100; // rounded to whole rupees, as usual on bills
      const [i] = await Invoices.create([{ number: await numbered('INV', s), kind: 'INVOICE', patientId: p._id, admissionId: items.find((x) => x.admissionId)?.admissionId, status: total === 0 ? 'PAID' : 'ISSUED', issuedAt: new Date(), issuedBy: me.id, billedTo: { name: p.name, uhid: p.uhid, address: [p.address?.line, p.address?.city, p.address?.state, p.address?.pincode].filter(Boolean).join(', '), gstin: b.gstin || undefined },
        lines: items.map((x) => ({ description: x.description, kind: x.kind, hsnSac: x.hsnSac, quantity: x.quantity, unitPaise: x.unitPaise, discountPaise: x.discountPaise, gstBps: x.gstBps, taxablePaise: x.taxablePaise, taxPaise: x.taxPaise, totalPaise: x.totalPaise, referenceId: x.referenceId })), taxablePaise: sum('taxablePaise'), cgstPaise: cgst, sgstPaise: tax - cgst, igstPaise: 0, roundOffPaise: total - exact, totalPaise: total }], { session: s });
      const r = await InvoiceItems.updateMany({ _id: { $in: items.map((x) => x._id) }, ...OPEN }, { invoiceId: i._id }, { session: s }); if (r.modifiedCount !== items.length) throw new ConflictException('Some of these charges were just put on another invoice');
      await nextNumber(`advance-${p._id}`, s); const use = Math.min(await advance(p._id, s), total); if (use > 0) await credit(i._id, 'depositPaise', use, s); await audit(me, 'invoice.issue', { patientId: p._id, targetId: i._id, data: { number: i.number, totalPaise: total, advanceUsedPaise: Math.max(use, 0) } }, s); return i._id;
    }); changed('billing', p.accountId); return this.invoice(String(id));
  }
  @Can('refunds.approve') @Post('invoices/:id/cancel') @HttpCode(204) @ApiOperation({ summary: 'Cancel an invoice on which nothing was paid. Its number stays, its charges are open again' })
  async cancel(@Me() me: Caller, @IdParam() id: string, @Body() b: Because) { await tx(async (s) => { const i: any = await Invoices.findOneAndUpdate({ _id: id, kind: 'INVOICE', status: { $in: ['ISSUED', 'PARTLY_PAID', 'PAID'] }, paidPaise: 0 }, { status: 'CANCELLED', reason: b.reason }, { session: s }).lean(); if (!i) throw new ConflictException('Something was paid on this invoice. Refund it first'); await InvoiceItems.updateMany({ invoiceId: id }, { $unset: { invoiceId: 1 } }, { session: s }); await audit(me, 'invoice.cancel', { patientId: i.patientId, targetId: id, data: { ...b, number: i.number } }, s); }); changed('billing'); }

  @Can('billing.write') @Post('payments') @ApiOperation({ summary: 'Payment at the desk, for an invoice or as an advance' })
  async pay(@Me() me: Caller, @Body() b: NewPayment) {
    if (b.reference && /\d(?:[ -]?\d){12,18}/.test(b.reference)) throw new BadRequestException('Never enter a card number. Use the number on the slip'); await patientOr404(b.patientId); if (b.invoiceId && !(await Invoices.exists({ _id: b.invoiceId, patientId: b.patientId }))) throw new BadRequestException('This invoice belongs to somebody else');
    const before = async () => { const x: any = await Payments.findOne({ idempotencyKey: b.key }).lean(); if (x && (x.amountPaise !== b.amountPaise || String(x.patientId) !== b.patientId)) throw new ConflictException('This key was used for another payment'); return x; }; const old = await before(); if (old) return out(old);
    try { const p = await tx((s) => receive(me, { ...b }, s)); changed('billing'); return out(p.toObject()); } catch (e: any) { const again = e?.code === 11000 && await before(); if (again) return out(again); throw e; }
  }
  @Can('refunds.approve') @Post('payments/reconcile') @HttpCode(200) @Limit(20) @ApiOperation({ summary: 'Compare open online payments with Razorpay and Cashfree now. It also happens every hour' }) async compare(@Me() me: Caller) { const r = await reconcile(); await audit(me, 'payment.reconcile', { data: r }); return r; }
  @Can('billing.write') @Post('refunds') @ApiOperation({ summary: 'Ask for a refund. Somebody else has to approve it' })
  async ask(@Me() me: Caller, @Body() b: NewRefund) {
    const p: any = await Payments.findOne({ _id: b.paymentId, status: 'PAID' }).lean(); if (!p) throw new NotFoundException('Payment not found'); if (p.method === 'INSURANCE') throw new BadRequestException('Payments of an insurer are not refunded to the patient'); const waiting = ((await Refunds.find({ paymentId: p._id, status: { $in: ['REQUESTED', 'APPROVED'] } }).lean()) as any[]).reduce((n, r) => n + r.amountPaise, 0); if (b.amountPaise > p.amountPaise - p.refundedPaise - waiting) throw new BadRequestException('More than what is left of this payment');
    if (p.purpose === 'DEPOSIT' && b.amountPaise > await advance(p.patientId) - waiting) throw new BadRequestException('This part of the advance has been used'); const r = await Refunds.create({ ...b, invoiceId: p.invoiceId, patientId: p.patientId, requestedBy: me.id }); await audit(me, 'refund.request', { patientId: p.patientId, targetId: r._id, data: { amountPaise: b.amountPaise, reason: b.reason } }); changed('billing'); return out(r.toObject());
  }
  @Can('billing.read') @Get('refunds') @ApiOperation({ summary: 'Refunds, those waiting for a decision first' })
  async refunds(@Query() q: PageQuery) { const [items, total] = await Promise.all([sorted(Refunds, {}, q, { createdAt: 'createdAt', patient: { through: [[Patients, 'patientId']], field: 'name' }, reason: 'reason', amount: 'amountPaise', status: 'status' }, () => Refunds.aggregate([{ $addFields: { w: { $cond: [{ $eq: ['$status', 'REQUESTED'] }, 0, 1] } } }, { $sort: { w: 1, createdAt: -1 } }, { $skip: q.offset }, { $limit: q.limit }, { $project: { w: 0 } }])), Refunds.countDocuments()]); const [p, u]: any[] = await Promise.all([Patients.find({ _id: { $in: items.map((r) => r.patientId) } }, 'name uhid').lean(), Users.find({ _id: { $in: items.map((r) => r.requestedBy) } }, 'name').lean()]); const m = new Map(p.map((x: any) => [String(x._id), out(x)])); const n = new Map(u.map((x: any) => [String(x._id), x.name])); return { items: items.map((r) => ({ ...out(r), patient: m.get(String(r.patientId)), requestedByName: n.get(String(r.requestedBy)) })), total }; }
  @Can('refunds.approve') @Post('refunds/:id/decide') @HttpCode(200) @ApiOperation({ summary: 'Approve or reject. Not the person who asked. Online payments go back by the gateway' })
  async decide(@Me() me: Caller, @IdParam() id: string, @Body() b: Decision) {
    const r: any = await Refunds.findById(id).lean(); if (!r) throw new NotFoundException('Refund not found'); if (String(r.requestedBy) === me.id) throw new ForbiddenException('Somebody else has to decide about your own request');
    const mine: any = await Refunds.findOneAndUpdate({ _id: id, status: { $in: b.decision === 'APPROVE' ? ['REQUESTED', 'FAILED'] : ['REQUESTED', 'FAILED'] } }, { status: b.decision === 'APPROVE' ? 'APPROVED' : 'REJECTED', decidedBy: me.id, decidedAt: new Date() }).lean(); if (!mine) throw new ConflictException('This was decided already'); await audit(me, 'refund.decide', { patientId: r.patientId, targetId: id, data: { ...b, amountPaise: r.amountPaise } }); if (b.decision === 'REJECT') { changed('billing'); return { status: 'REJECTED' }; }
    const p: any = await Payments.findById(r.paymentId).lean(); let gatewayRefundId: string | undefined; if (p.gateway) try { gatewayRefundId = await refund(p, id, r.amountPaise); } catch (e: any) { await Refunds.updateOne({ _id: id }, { status: 'FAILED' }); log.error(`Refund ${id}: ${e.message}`); throw new HttpException(e instanceof GatewayError ? e.message : 'The refund failed', 502); }
    try { await tx(async (s) => { if (p.purpose === 'DEPOSIT') { await nextNumber(`advance-${p.patientId}`, s); if (!p.gateway && r.amountPaise > await advance(p.patientId, s)) throw new ConflictException('This part of the advance has been used in the meantime'); } if (!(await Payments.updateOne({ _id: p._id, $expr: { $lte: [{ $add: ['$refundedPaise', r.amountPaise] }, '$amountPaise'] } }, { $inc: { refundedPaise: r.amountPaise } }, { session: s })).modifiedCount) throw new ConflictException('More than what is left of this payment'); let creditNoteId; const i: any = r.invoiceId && await Invoices.findById(r.invoiceId).session(s).lean();
      if (i) { const part = r.amountPaise / i.totalPaise; const tax = Math.round((i.cgstPaise + i.sgstPaise) * part); const c = Math.floor(tax / 2); const [n] = await Invoices.create([{ number: await numbered('CN', s), kind: 'CREDIT_NOTE', originalInvoiceId: i._id, patientId: i.patientId, status: 'ISSUED', issuedAt: new Date(), issuedBy: me.id, billedTo: i.billedTo, reason: r.reason, lines: [{ description: `Refund for invoice ${i.number}`, kind: 'OTHER', quantity: 1, unitPaise: r.amountPaise - tax, discountPaise: 0, gstBps: 0, taxablePaise: r.amountPaise - tax, taxPaise: tax, totalPaise: r.amountPaise }], taxablePaise: r.amountPaise - tax, cgstPaise: c, sgstPaise: tax - c, igstPaise: 0, roundOffPaise: 0, totalPaise: r.amountPaise }], { session: s }); creditNoteId = n._id; await Invoices.updateOne({ _id: i._id }, { $inc: { refundedPaise: r.amountPaise } }, { session: s }); }
      await Refunds.updateOne({ _id: id }, { status: 'PAID', number: await numbered('RF', s), gatewayRefundId, creditNoteId }, { session: s }); await notify('REFUND_DONE', [patientTarget(await Patients.findById(r.patientId).session(s).lean())], { amount: rupees(r.amountPaise) }, { session: s }); }); } catch (e: any) { if (!p.gateway) await Refunds.updateOne({ _id: id }, { status: 'FAILED' }); else log.error(`Refund ${id}: the gateway has paid it back (${gatewayRefundId}), but it is not booked. Please check it by hand: ${e.message}`); throw e; } changed('billing'); return { status: 'PAID' };
  }
}

@ApiTags('Patient app') @ApiBearerAuth() @PatientOnly() @Controller('my/billing')
export class MyBillingController {
  private async mine(me: Caller) { return (await Patients.find({ accountId: me.id }, '_id').lean()).map((p: any) => p._id); }
  @Get() @ApiOperation({ summary: 'Bills and receipts of my family, and the ways to pay' })
  async list(@Me() me: Caller) { const ids = await this.mine(me); const [i, p]: any[] = await Promise.all([Invoices.find({ patientId: { $in: ids } }).sort({ issuedAt: -1 }).limit(100).lean(), Payments.find({ patientId: { $in: ids }, status: 'PAID' }, 'receiptNumber patientId invoiceId purpose method gateway amountPaise refundedPaise paidAt').sort({ paidAt: -1 }).limit(100).lean()]); const ways = await available(); return { gateways: ways.map((g) => g.code), ways: ways.map((g) => ({ code: g.code, name: g.name, test: g.code === 'MOCK' || !g.account?.live })), invoices: i.map((x: any) => { const { issuedBy, ...r } = out(x); return { ...r, duePaise: due(x) }; }), payments: out(p) }; }
  @Get('invoices/:id/pdf') @ApiOperation({ summary: 'My invoice as PDF' }) async file(@Me() me: Caller, @IdParam() id: string, @Res() res: Response) { const i: any = await Invoices.findOne({ _id: id, patientId: { $in: await this.mine(me) } }).lean(); if (!i) throw new NotFoundException('Invoice not found'); await pdf(i, res); }
  @Post('payments') @ApiOperation({ summary: 'Start an online payment of what is due on an invoice' })
  async begin(@Me() me: Caller, @Body() b: StartPayment) {
    const way = (await available()).find((g) => g.code === b.gateway); if (!way) throw new BadRequestException('This way to pay is not offered'); const i: any = await Invoices.findOne({ _id: b.invoiceId, patientId: { $in: await this.mine(me) } }).lean(); if (!i) throw new NotFoundException('Invoice not found'); const amountPaise = due(i); if (amountPaise < 100) throw new BadRequestException('Nothing is left to pay'); const u: any = await Users.findById(me.id).lean();
    const old: any = await Payments.findOne({ invoiceId: i._id, gateway: b.gateway, ...(way.account ? { gatewayKey: way.account.keyId } : {}), amountPaise, status: 'CREATED', createdAt: { $gt: new Date(Date.now() - 900_000) }, checkout: { $exists: true } }).lean(); if (old) return { id: String(old._id), gateway: b.gateway, amountPaise, checkout: old.checkout };
    const _id = new mongoose.Types.ObjectId(); try { const o = await createOrder(b.gateway, { paymentId: String(_id), amountPaise, customer: { id: me.id, mobile: u.mobile } }); await Payments.create({ _id, patientId: i.patientId, invoiceId: i._id, purpose: 'INVOICE', method: 'GATEWAY', gateway: b.gateway, gatewayKey: o.gatewayKey, gatewayOrderId: o.orderId, amountPaise, idempotencyKey: `online-${_id}`, checkout: o.checkout }); return { id: String(_id), gateway: b.gateway, amountPaise, checkout: o.checkout }; } catch (e: any) { if (e instanceof GatewayError) throw new HttpException(e.message, 502); throw e; }
  }
  @Post('payments/:id/verify') @HttpCode(200) @Limit(60) @ApiOperation({ summary: 'After the payment: send what the gateway gave. The server checks it' })
  async check(@Me() me: Caller, @IdParam() id: string, @Body() b: VerifyPayment) { const p: any = await Payments.findOne({ _id: id, patientId: { $in: await this.mine(me) }, gateway: { $exists: true } }).lean(); if (!p) throw new NotFoundException('Payment not found'); if (p.status !== 'PAID') { let ok; try { ok = await verify(p, b); } catch (e: any) { throw new HttpException(e.message, 502); } if (!ok) throw new BadRequestException('The payment is not confirmed yet'); const x = await settle(p._id, ok); changed('billing', me.id); return { status: 'PAID', receiptNumber: x.receiptNumber }; } return { status: 'PAID', receiptNumber: p.receiptNumber }; }
}
@Controller('webhooks')
export class PaymentWebhooks {
  @Public() @Limit(3000) @Post(':gateway') @HttpCode(200) @ApiExcludeEndpoint()
  async take(@Param('gateway') name: string, @Req() req: RawBodyRequest<Request>, @Headers() h: Record<string, unknown>) {
    const g = name === 'razorpay' ? 'RAZORPAY' : name === 'cashfree' ? 'CASHFREE' : null; const e = g && req.rawBody ? await readWebhook(g, req.rawBody, h) : undefined; if (e === undefined) throw new NotFoundException(); if (!e) return { received: true }; const p: any = await Payments.findOne({ gateway: g, gatewayOrderId: { $eq: e.orderId } }).lean(); if (!p) { log.warn(`${g} reported a payment for an unknown order`); return { received: true }; }
    if (e.amountPaise !== p.amountPaise) { log.error(`${g} payment ${p._id}: another amount than ordered. Please check it by hand`); return { received: true }; }
    await settle(p._id, e.paymentId); await WebhookEvents.updateOne({ _id: `${g}:${e.eventId}` }, { $setOnInsert: { gateway: g, type: 'paid', processedAt: new Date() } }, { upsert: true }); changed('billing'); return { received: true };
  }
}
