/** Lists reload when the server says that something changed. Without a connection they still reload every 30 seconds. */
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { accessToken, api } from './api';
const KEYS: Record<string, string[]> = { appointments: ['/appointments', 'slots', 'encounter', 'dashboard'], admissions: ['/admissions', 'wards', 'admission', 'dashboard'], emergency: ['emergency', 'dashboard'], doctors: ['doctors'], notifications: ['/notifications'], prescriptions: ['/pharmacy/queue'], billing: ['/invoices', '/refunds', '/claims', 'account'], lab: ['/lab/orders', 'lab-order', 'critical'], stock: ['/medicines'], operations: ['operations'], medicines: ['medicine-round', 'medicine-sheet'], handovers: ['handovers'], incidents: ['/incidents'], equipment: ['/equipment', '/equipment-jobs'], housekeeping: ['housekeeping', 'my-housekeeping'], store: ['/store-items', '/store-requests', 'store-movements', 'my-store-requests'], waste: ['waste', '/waste/collections'], attendance: ['attendance-day', 'attendance-register', 'attendance-corrections', 'my-attendance'], ambulance: ['/ambulance-trips', 'ambulances', 'dashboard'] };
export function useLive() {
  const client = useQueryClient();
  useEffect(() => {
    const s = io({ transports: ['websocket'], reconnectionDelayMax: 20_000, auth: (cb) => { void api('GET', '/me').catch(() => undefined).then(() => cb({ token: accessToken() })); } }); // asking for /me first renews an expired token
    s.on('changed', (topic: string) => { for (const k of KEYS[topic] ?? []) void client.invalidateQueries({ queryKey: [k] }); });
    return () => { s.close(); };
  }, [client]);
}
