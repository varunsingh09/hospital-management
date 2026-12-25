/** How the hospital looks: one colour and one logo, for panel, website, apps and printed papers. */
import { BrandFiles, HospitalSettings } from '../models/index.js';
export const BRAND = '#0f6b66';
/** Contrast of white text on this colour (WCAG). Below 4.5 many people could not read the buttons. */
export function contrastWithWhite(hex: string) { const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05); }
const LOGO_BYTES = 120_000;
/** Reads what the browser sends. Only real PNG and JPEG pictures: an SVG could carry a program. */
export function readLogo(image: string): { mime: string; data: Buffer } | null { const m = /^data:image\/(?:png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$/.exec(image); if (!m) return null; const data = Buffer.from(m[1], 'base64'); const png = data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])); const jpeg = data[0] === 255 && data[1] === 216 && data[2] === 255; return data.length <= LOGO_BYTES && (png || jpeg) ? { mime: png ? 'image/png' : 'image/jpeg', data } : null; }
/** Name, address and logo on top of every printed paper. */
export async function letterhead(doc: PDFKit.PDFDocument) {
  const [h, l]: any[] = await Promise.all([HospitalSettings.findById('hospital').lean(), BrandFiles.findById('logo').lean()]); const color = h.brandColor || BRAND; const top = doc.y; let left = 50;
  if (l) try { doc.image(Buffer.from(l.data.buffer ?? l.data), 50, top, { fit: [110, 46] }); left = 172; } catch { /* a picture that cannot be read must not stop a bill */ }
  doc.fillColor(color).font('Helvetica-Bold').fontSize(16).text(h.legalName || h.name, left, top).fillColor('#33484a').font('Helvetica').fontSize(9).text([h.address, h.phone, h.gstin && `GSTIN ${h.gstin}`].filter(Boolean).join('\n'), left); const y = Math.max(doc.y, l ? top + 50 : 0) + 8; doc.moveTo(50, y).lineTo(545, y).lineWidth(2).strokeColor(color).stroke(); doc.fillColor('#000000').strokeColor('#000000'); doc.x = 50; doc.y = y + 14; return h;
}
