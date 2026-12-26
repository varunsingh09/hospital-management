/** Push messages by Firebase. Only in a build that has the Firebase files of the hospital (see docs/APPS.md). */
import { Platform } from 'react-native';
import { api } from './api';
import { PUSH } from './config';
import { TEXT } from './text/push';
let stop: (() => void) | null = null;
export async function startPush() {
  if (!PUSH || Platform.OS === 'web' || stop) return;
  try { const m = require('@react-native-firebase/messaging'); const f = m.getMessaging(); const status = await m.requestPermission(f); if (status !== m.AuthorizationStatus.AUTHORIZED && status !== m.AuthorizationStatus.PROVISIONAL) return; const give = (token: string) => api('PUT', '/me/push', { token }).catch(() => undefined); await give(await m.getToken(f)); stop = m.onTokenRefresh(f, give); } catch (e) { console.warn(TEXT.pushMessagesAreNotAvailable, e); }
}
export const stopPush = () => { stop?.(); stop = null; };
