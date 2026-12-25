/** Which family member the screens speak about, and what the website has handed over. */
import { Platform } from 'react-native';
import { create } from 'zustand';
import { useGet } from '../api';
export const useWho = create<{ id: string | null }>(() => ({ id: null }));
export function usePerson() { const q = useGet<any[]>('/my/patients'); const id = useWho((s) => s.id); const list = q.data ?? []; return { q, list, person: list.find((p) => p.id === id) ?? list[0] }; }
function fromWebsite() { if (Platform.OS !== 'web') return null; const p = new URLSearchParams(window.location.search); const doctor = p.get('doctor'); const at = p.get('at'); if (!doctor || !/^[0-9a-f]{24}$/.test(doctor)) return null; window.history.replaceState(null, '', window.location.pathname); return { doctor, at: at && !Number.isNaN(Date.parse(at)) ? new Date(at).toISOString() : undefined }; }
export const wish: { now: { doctor: string; at?: string } | null } = { now: fromWebsite() };
