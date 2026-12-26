import { token } from './api';
import { SERVER } from './config';
import { TEXT } from './text/files-web';
export async function openPdf(path: string, name: string) { const r = await fetch(`${SERVER}/api/v1${path}`, { headers: { authorization: `Bearer ${await token()}` } }); if (!r.ok) throw new Error(TEXT.theFileCouldNotBeLoaded); const a = document.createElement('a'); a.href = URL.createObjectURL(await r.blob()); a.download = `${name}.pdf`; document.body.append(a); a.click(); a.remove(); }
