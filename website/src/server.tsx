/** The public website: complete HTML from the server, so that search engines and old phones can read it. It also serves the patient app at /app and passes /api on. */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer, IncomingMessage, request, ServerResponse } from 'node:http';
import { request as secure } from 'node:https';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { API, bookable, day, Doctor, get, next, slots } from './data.js';
import { About, brandOf, Contact, DepartmentPage, Departments, Document, DoctorPage, Doctors, Home, item, listing, Missing, Site, Trouble, View } from './pages.js';

const root = fileURLToPath(new URL('..', import.meta.url)); const url = (process.env.WEBSITE_URL || `http://localhost:${process.env.WEBSITE_PORT || 5190}`).replace(/\/$/, '');
const TYPES: Record<string, string> = { '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.webp': 'image/webp' };
const BASE = { 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', 'x-frame-options': 'DENY', 'permissions-policy': 'camera=(), microphone=(), geolocation=()', ...(url.startsWith('https') ? { 'strict-transport-security': 'max-age=31536000' } : {}) };
const SITE = "default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'";
const APP = "default-src 'self'; script-src 'self' https://checkout.razorpay.com https://sdk.cashfree.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://*.razorpay.com https://*.cashfree.com; frame-src https://*.razorpay.com https://*.cashfree.com; form-action 'self' https://*.cashfree.com https://*.razorpay.com; base-uri 'none'; frame-ancestors 'none'";

async function view(path: string, q: URLSearchParams, site: Site): Promise<View> {
  const [, a, b, more] = path.split('/'); if (more !== undefined) return Missing(); const doctors = () => get<Doctor[]>('/doctors');
  if (!a) { const l = (await doctors()).slice(0, 6); return Home(site, await Promise.all(l.map(async (d) => ({ d, list: await next(d.id) })))); }
  if (a === 'doctors' && !b) { const text = (q.get('q') ?? '').trim().slice(0, 60); const department = /^[0-9a-f]{24}$/.test(q.get('department') ?? '') ? q.get('department')! : ''; const on = bookable(q.get('day')); const t = text.toLowerCase(); let l = (await doctors()).filter((d) => (!department || d.departmentId === department) && (!t || [d.name, d.department, ...(d.specialities ?? [])].some((x) => x.toLowerCase().includes(t)))); const many = l.length > 30; let out: { d: Doctor; list?: any[] }[] = await Promise.all(l.map(async (d) => ({ d, list: on ? await slots(d.id, on) : many ? undefined : await next(d.id) }))); if (on) out = out.filter((x) => x.list!.length); return Doctors(site, out, { q: text, department, on }); }
  if (a === 'doctors') { const d = (await doctors()).find((x) => x.slug === b); const on = bookable(q.get('day')); return d ? DoctorPage(site, d, await Promise.all((on ? [on] : [0, 1, 2, 3, 4, 5, 6].map((n) => day(n))).map(async (x) => ({ on: x, list: await slots(d.id, x) }))), on) : Missing(); }
  if (a === 'departments' && !b) return Departments(site);
  if (a === 'departments') { const d = site.departments.find((x) => x.code.toLowerCase() === b); return d ? DepartmentPage(site, d, await Promise.all((await doctors()).filter((x) => x.departmentId === d.id).slice(0, 20).map(async (x) => ({ d: x, list: await next(x.id) })))) : Missing(); }
  if (!b && a === 'about') return About(site); if (!b && a === 'contact') return Contact(site);
  return (b ? item(site, a, b) : listing(site, a)) ?? Missing();
}
const load = async (): Promise<Site> => { const [hospital, pages, departments] = await Promise.all([get('/hospital'), get<any[]>('/website'), get<any[]>('/departments')]); return { hospital, pages, departments, url }; };
const escape = (s: string) => s.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
async function sitemap(site: Site) { const kinds: Record<string, string> = { SERVICE: 'services', FACILITY: 'facilities', PACKAGE: 'packages', CAREER: 'careers', PAGE: 'info' }; const paths = ['/', '/about', '/doctors', '/departments', '/services', '/facilities', '/packages', '/careers', '/contact', ...(await get<Doctor[]>('/doctors')).map((d) => `/doctors/${d.slug}`), ...site.departments.map((d) => `/departments/${d.code.toLowerCase()}`), ...site.pages.filter((p) => kinds[p.kind] && p.body && p.slug !== 'about-us').map((p) => `/${kinds[p.kind]}/${p.slug}`)]; return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${escape(url + p)}</loc></url>`).join('')}</urlset>`; }

function file(res: ServerResponse, folder: string, path: string, headers: Record<string, string>, index = false) {
  const base = join(root, folder); let full = normalize(join(base, path)); if (!full.startsWith(base) || !existsSync(full) || !statSync(full).isFile()) { if (!index || extname(path)) return false; full = join(base, 'index.html'); if (!existsSync(full)) return false; }
  const once = /\/_expo\/|\.woff2$|-[0-9a-f]{20,}\.|\.[0-9a-f]{20,}\./.test(full); res.writeHead(200, { ...BASE, ...headers, 'content-type': TYPES[extname(full)] ?? 'application/octet-stream', 'cache-control': full.endsWith('.html') ? 'no-cache' : once ? 'public, max-age=31536000, immutable' : 'public, max-age=3600' }); createReadStream(full).pipe(res); return true;
}
/** The patient app speaks to the backend through the same address. */
function pass(req: IncomingMessage, res: ServerResponse) {
  const to = new URL(API); const from = [req.headers['x-forwarded-for'], req.socket.remoteAddress].filter(Boolean).join(', '); const p = (to.protocol === 'https:' ? secure : request)({ protocol: to.protocol, hostname: to.hostname, port: to.port, method: req.method, path: req.url, headers: { ...req.headers, host: to.host, 'x-forwarded-for': from } }, (r) => { res.writeHead(r.statusCode ?? 502, r.headers); r.pipe(res); });
  p.on('error', () => { if (!res.headersSent) res.writeHead(502, { 'content-type': 'application/json' }); res.end('{"statusCode":502,"message":"The hospital server cannot be reached. Please try again"}'); }); req.pipe(p);
}
export const server = createServer(async (req, res) => {
  const u = new URL(req.url ?? '/', 'http://x'); let path = u.pathname; if (path.startsWith('/api/v1/')) return pass(req, res); if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, BASE).end(); return; } try { path = decodeURIComponent(path); } catch { path = '/404/x/x'; }
  if (path === '/app') { res.writeHead(308, { location: `/app/${u.search}` }).end(); return; }
  if (path.startsWith('/app/')) { if (!file(res, 'app', path.slice(5) || 'index.html', { 'content-security-policy': APP, 'referrer-policy': 'no-referrer' }, true)) res.writeHead(404, { ...BASE, 'content-type': 'text/plain' }).end('Not found'); return; }
  if (path.startsWith('/static/')) { if (!file(res, 'static', path.slice(8), {})) res.writeHead(404, BASE).end(); return; }
  if (path.length > 1 && path.endsWith('/')) { res.writeHead(308, { ...BASE, location: `/${path.replace(/^\/+|\/+$/g, '')}${u.search}` }).end(); return; }
  if (path === '/robots.txt') { res.writeHead(200, { ...BASE, 'content-type': 'text/plain' }).end(`User-agent: *\nDisallow: /app/\nDisallow: /api/\nSitemap: ${url}/sitemap.xml\n`); return; }
  if (path === '/brand.css' || path === '/icon.svg') { const c = brandOf(await get('/hospital').catch(() => null)); const css = path === '/brand.css'; res.writeHead(200, { ...BASE, 'content-type': TYPES[css ? '.css' : '.svg'], 'cache-control': 'public, max-age=300' }).end(css ? `:root{--brand:${c}}` : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="10" fill="${c}"/><path d="M16 8.5v15M8.5 16h15" stroke="#fff" stroke-width="4.6" stroke-linecap="round"/></svg>`); return; }
  let site: Site; let v: View; try { site = await load(); if (path === '/sitemap.xml') { res.writeHead(200, { ...BASE, 'content-type': 'application/xml; charset=utf-8' }).end(await sitemap(site)); return; } v = await view(path, u.searchParams, site); }
  catch (e: any) { console.error(`${new Date().toISOString()} ${path}: ${e.message}`); site = { hospital: { name: process.env.PUBLIC_PRODUCT_NAME || 'Hospital' }, pages: [], departments: [], url }; v = Trouble(); }
  res.writeHead(v.status ?? 200, { ...BASE, 'content-type': 'text/html; charset=utf-8', 'content-security-policy': SITE, 'cache-control': v.status ? 'no-store' : 'public, max-age=30' }); res.end(`<!doctype html>${renderToStaticMarkup(<Document site={site} view={v} />)}`);
});
if (process.argv[1] === fileURLToPath(import.meta.url)) { const port = Number(process.env.WEBSITE_PORT || 5190); server.listen(port, () => console.log(`Website on port ${port}`)); for (const s of ['SIGTERM', 'SIGINT'] as const) process.once(s, () => server.close(() => process.exit(0)).closeAllConnections()); }
