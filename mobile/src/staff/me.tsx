import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { View } from 'react-native';
import { logOut, useGet, useSend } from '../api';
import { confirm } from '../confirm';
import { DateField } from '../calendar';
import { clock, dayKey, dayName, near, plus, today, words } from '../format';
import { Box, Button, c, Choose, Failed, H, Item, Loaded, Screen, T } from '../ui';
import { refreshAll } from './lists';
const SHIFT: Record<string, string> = { MORNING: 'Morning', EVENING: 'Evening', NIGHT: 'Night', GENERAL: 'Day', OFF: 'Off' };
export function Me() {
  const nav = useNavigation<any>(); const me = useGet('/me'); const duty = useGet<any[]>('/me/duty'); const leave = useGet<any[]>('/me/leaves'); const news = useGet('/notifications?limit=1&unread=true'); const [ask, setAsk] = useState(false); const [from, setFrom] = useState(''); const [to, setTo] = useState(''); const [kind, setKind] = useState('CASUAL'); const send = useSend(); const a = future(from), b = to ? future(to) : a;
  return <Screen top onRefresh={refreshAll}><H big>{me.data?.name}</H><T color={c.soft}>{me.data && me.data.roleName}, {me.data?.email}</T><View><Item title="Notifications" right={news.data?.unread ? `${news.data.unread} new` : 'Open'} onPress={() => nav.navigate('Notifications')} /></View>
    <Presence />
    <H>My next 14 days</H><Loaded q={duty}>{(l) => <View>{l.map((d) => { const what = d.leave ? 'Leave' : d.shift ? SHIFT[d.shift] : ''; const hours = d.hours.map((h: any) => `${clock(h.fromMinute)} to ${clock(h.toMinute)}${h.room ? `, room ${h.room}` : ''}`).join('\n'); return <Item key={d.day} title={dayName(d.day)} detail={[d.holiday, hours].filter(Boolean).join('\n') || undefined} right={what || (hours ? 'Consulting' : 'Nothing planned')} tone={what || hours ? c.ink : c.soft} />; })}</View>}</Loaded>
    <H>Leave</H>{leave.data?.map((x) => <Item key={x.id} title={`${dayName(dayKey(x.from))} to ${dayName(dayKey(x.to))}`} detail={words(x.kind)} right={x.status === 'REQUESTED' ? 'Waiting' : words(x.status)} tone={x.status === 'APPROVED' ? c.green : c.soft} />)}{ask ? <Box><Choose label="Kind" value={kind} onChange={setKind} options={['CASUAL', 'SICK', 'EARNED', 'UNPAID'].map((value) => ({ value, label: words(value) }))} /><DateField label="First day" value={from} onChange={setFrom} min={today()} max={plus(today(), 366)} /><DateField label="Last day" value={to} onChange={setTo} placeholder="Empty: one day" min={a ?? today()} max={plus(today(), 366)} /><Failed e={send} /><Button label="Ask for leave" disabled={!a || !b || b < a} busy={send.isPending} onPress={() => send.mutate({ path: '/me/leaves', body: { kind, from: a, to: b } }, { onSuccess: () => { setAsk(false); setFrom(''); setTo(''); } })} /></Box> : <Button kind="quiet" label="Ask for leave" onPress={() => setAsk(true)} />}
    <Button kind="quiet" label="Log out" onPress={() => confirm('Log out?', 'This phone shows no patients any more until you log in again.', 'Log out', () => void logOut())} /></Screen>;
}
const hm = (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; const timeOf = (t: string) => clock(Math.floor(((new Date(t).getTime() + 19_800_000) % 86_400_000) / 60_000));
/** Check in and out. Without an employee record there is nothing to show. */
function Presence() {
  const q = useGet<any>('/me/attendance', 60_000); const send = useSend(); const m = q.data; if (!m?.employee || !m.selfService) return null;
  return <><H>Attendance</H><Box><T bold>{m.checkedIn ? `Checked in since ${timeOf(m.since)}` : 'Not checked in'}</T><T color={c.soft}>{m.shift === 'OFF' ? 'Today is your day off' : `${SHIFT[m.shift]} shift, ${timeOf(m.begins)} to ${timeOf(m.ends)}`}</T><Failed e={send} />{m.here ? <Button kind={m.checkedIn ? 'quiet' : 'main'} label={m.checkedIn ? 'Check out' : 'Check in'} busy={send.isPending} onPress={() => send.mutate({ path: `/me/attendance/${m.checkedIn ? 'out' : 'in'}`, body: {} })} /> : <T>Check in and out in the network of the hospital.</T>}<T size="small" color={c.soft}>This month: {m.totals.present} present, {m.totals.leave} leave, {m.totals.late} times late, {hm(m.totals.workedMinutes)} worked. Corrections: in the panel under My login.</T></Box></>;
}
const future = (s: string) => { const m = /^\s*(\d{1,2})[./-](\d{1,2})[./-](\d{4})\s*$/.exec(s); if (!m) return null; const d = `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; const x = new Date(`${d}T00:00:00Z`); return Number.isNaN(x.getTime()) || x.toISOString().slice(0, 10) !== d ? null : d; };
export function Notifications() {
  const nav = useNavigation<any>(); const q = useGet('/notifications?limit=50'); const send = useSend(); const to = (l?: string): [string, any] | null => { const m = /^\/(patients|lab|visits)\/([0-9a-f]{24})$/.exec(l ?? ''); return m ? [{ patients: 'Patient', lab: 'Order', visits: 'Visit' }[m[1]]!, { id: m[2] }] : null; };
  return <Screen onRefresh={refreshAll}><Loaded q={q}>{(l) => l.items.length ? <>{l.unread > 0 && <Button small kind="quiet" label="Mark all as read" busy={send.isPending} onPress={() => send.mutate({ path: '/notifications/read', body: {} })} />}{l.items.map((n: any) => { const t = to(n.link); return <Box key={n.id}><T bold={!n.read}>{n.title}</T><T>{n.body}</T><T size="small" color={c.soft}>{near(n.createdAt)}</T>{t && <Button small kind="quiet" label="Open" onPress={() => { send.mutate({ path: '/notifications/read', body: { ids: [n.id] } }); nav.navigate(...t); }} />}</Box>; })}</> : <T>Nothing yet.</T>}</Loaded></Screen>;
}
