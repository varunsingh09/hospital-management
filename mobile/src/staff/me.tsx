import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { View } from 'react-native';
import { logOut, useGet, useSend } from '../api';
import { confirm } from '../confirm';
import { DateField } from '../calendar';
import { clock, dayKey, dayName, near, plus, today, words } from '../format';
import { Box, Button, c, Choose, Failed, H, Item, Loaded, Screen, T } from '../ui';
import { refreshAll } from './lists';
import { COMMON } from '../text/common';
import { TEXT } from '../text/staff-me';
const SHIFT: Record<string, string> = { MORNING: COMMON.morning, EVENING: COMMON.evening, NIGHT: TEXT.night, GENERAL: TEXT.day, OFF: TEXT.off };
export function Me() {
  const nav = useNavigation<any>(); const me = useGet('/me'); const duty = useGet<any[]>('/me/duty'); const leave = useGet<any[]>('/me/leaves'); const left = useGet<any>('/me/leave-balance'); const news = useGet('/notifications?limit=1&unread=true'); const [ask, setAsk] = useState(false); const [from, setFrom] = useState(''); const [to, setTo] = useState(''); const [kind, setKind] = useState('CASUAL'); const send = useSend(); const a = future(from), b = to ? future(to) : a;
  return <Screen top onRefresh={refreshAll}><H big>{me.data?.name}</H><T color={c.soft}>{me.data && me.data.roleName}, {me.data?.email}</T><View><Item title={COMMON.notifications} right={news.data?.unread ? COMMON.newText(news.data.unread) : COMMON.open} onPress={() => nav.navigate('Notifications')} /></View>
    <Presence />
    <H>{TEXT.myNext14Days}</H><Loaded q={duty}>{(l) => <View>{l.map((d) => { const what = d.leave ? TEXT.leave : d.shift ? SHIFT[d.shift] : ''; const hours = d.hours.map((h: any) => TEXT.to(clock(h.fromMinute), clock(h.toMinute), h.room ? TEXT.room(h.room) : '')).join('\n'); return <Item key={d.day} title={dayName(d.day)} detail={[d.holiday, hours].filter(Boolean).join('\n') || undefined} right={what || (hours ? TEXT.consulting : TEXT.nothingPlanned)} tone={what || hours ? c.ink : c.soft} />; })}</View>}</Loaded>
    <H>{TEXT.leave}</H>{!!left.data?.items.length && <Box><T bold>{TEXT.leftIn(left.data.startsIn === 4 ? `${left.data.year}/${String(left.data.year + 1).slice(2)}` : left.data.year)}</T>{left.data.items.map((b: any) => <T key={b.kind}>{TEXT.leftOf(words(b.kind), b.left, b.entitled + b.carried + b.corrected)}</T>)}</Box>}{leave.data?.map((x) => <Item key={x.id} title={COMMON.to(dayName(dayKey(x.from)), dayName(dayKey(x.to)))} detail={words(x.kind)} right={x.status === 'REQUESTED' ? COMMON.waiting : words(x.status)} tone={x.status === 'APPROVED' ? c.green : c.soft} />)}{ask ? <Box><Choose label={TEXT.kind} value={kind} onChange={setKind} options={['CASUAL', 'SICK', 'EARNED', 'UNPAID'].map((value) => ({ value, label: words(value) }))} /><DateField label={TEXT.firstDay} value={from} onChange={setFrom} min={today()} max={plus(today(), 366)} /><DateField label={TEXT.lastDay} value={to} onChange={setTo} placeholder={TEXT.emptyOneDay} min={a ?? today()} max={plus(today(), 366)} /><Failed e={send} /><Button label={TEXT.askForLeave} disabled={!a || !b || b < a} busy={send.isPending} onPress={() => send.mutate({ path: '/me/leaves', body: { kind, from: a, to: b } }, { onSuccess: () => { setAsk(false); setFrom(''); setTo(''); } })} /></Box> : <Button kind="quiet" label={TEXT.askForLeave} onPress={() => setAsk(true)} />}
    <Button kind="quiet" label={COMMON.logOut} onPress={() => confirm(COMMON.logOut2, TEXT.thisPhoneShowsNoPatientsAny, COMMON.logOut, () => void logOut())} /></Screen>;
}
const hm = (m: number) => TEXT.h(Math.floor(m / 60), String(m % 60).padStart(2, '0')); const timeOf = (t: string) => clock(Math.floor(((new Date(t).getTime() + 19_800_000) % 86_400_000) / 60_000));
/** Check in and out. Without an employee record there is nothing to show. */
function Presence() {
  const q = useGet<any>('/me/attendance', 60_000); const send = useSend(); const m = q.data; if (!m?.employee || !m.selfService) return null;
  return <><H>{TEXT.attendance}</H><Box><T bold>{m.checkedIn ? TEXT.checkedInSince(timeOf(m.since)) : TEXT.notCheckedIn}</T><T color={c.soft}>{m.shift === 'OFF' ? TEXT.todayIsYourDayOff : TEXT.shiftTo(SHIFT[m.shift], timeOf(m.begins), timeOf(m.ends))}</T><Failed e={send} />{m.here ? <Button kind={m.checkedIn ? 'quiet' : 'main'} label={m.checkedIn ? TEXT.checkOut : TEXT.checkIn} busy={send.isPending} onPress={() => send.mutate({ path: `/me/attendance/${m.checkedIn ? 'out' : 'in'}`, body: {} })} /> : <T>{TEXT.checkInAndOutInThe}</T>}<T size="small" color={c.soft}>{TEXT.thisMonth} {m.totals.present} {TEXT.present} {m.totals.leave} {TEXT.leave2} {m.totals.late} {TEXT.timesLate} {hm(m.totals.workedMinutes)} {TEXT.workedCorrectionsInThePanelUnder}</T></Box></>;
}
const future = (s: string) => { const m = /^\s*(\d{1,2})[./-](\d{1,2})[./-](\d{4})\s*$/.exec(s); if (!m) return null; const d = `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; const x = new Date(`${d}T00:00:00Z`); return Number.isNaN(x.getTime()) || x.toISOString().slice(0, 10) !== d ? null : d; };
export function Notifications() {
  const nav = useNavigation<any>(); const q = useGet('/notifications?limit=50'); const send = useSend(); const to = (l?: string): [string, any] | null => { const m = /^\/(patients|lab|visits)\/([0-9a-f]{24})$/.exec(l ?? ''); return m ? [{ patients: 'Patient', lab: 'Order', visits: 'Visit' }[m[1]]!, { id: m[2] }] : null; };
  return <Screen onRefresh={refreshAll}><Loaded q={q}>{(l) => l.items.length ? <>{l.unread > 0 && <Button small kind="quiet" label={COMMON.markAllAsRead} busy={send.isPending} onPress={() => send.mutate({ path: '/notifications/read', body: {} })} />}{l.items.map((n: any) => { const t = to(n.link); return <Box key={n.id}><T bold={!n.read}>{n.title}</T><T>{n.body}</T><T size="small" color={c.soft}>{near(n.createdAt)}</T>{t && <Button small kind="quiet" label={COMMON.open} onPress={() => { send.mutate({ path: '/notifications/read', body: { ids: [n.id] } }); nav.navigate(...t); }} />}</Box>; })}</> : <T>{COMMON.nothingYet}</T>}</Loaded></Screen>;
}
