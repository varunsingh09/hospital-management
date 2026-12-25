import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { token } from './api';
import { SERVER } from './config';
/** Loads a PDF with the login, hands it to the phone and does not leave it lying around longer than needed. */
export async function openPdf(path: string, name: string) { const target = new File(Paths.cache, `${name}.pdf`); if (target.exists) target.delete(); const file = await File.downloadFileAsync(`${SERVER}/api/v1${path}`, target, { headers: { authorization: `Bearer ${await token()}` } }); try { await Sharing.shareAsync(file.uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: name }); } finally { setTimeout(() => { try { file.delete(); } catch { /* gone already */ } }, 60_000); } }
