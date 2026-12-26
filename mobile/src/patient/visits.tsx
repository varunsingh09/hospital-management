import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Linking, ScrollView, View } from 'react-native';
import { queryClient, useGet, useSend } from '../api';
import { confirm } from '../confirm';
import { Calendar } from '../calendar';
import { dayKey, dayName, hour, near, plus, rupees, time, today } from '../format';
import { Band, Box, Button, c, Choose, Failed, Field, H, Item, Loaded, Screen, T } from '../ui';
import { usePerson, useWho } from './who';
import { COMMON } from '../text/common';
import { TEXT } from '../text/patient-visits';
export const refreshAll = () => queryClient.invalidateQueries();
/** The band of the chosen person; a tap changes to the next one of the family. */
export function Who({ allergies }: { allergies?: any[] }) { const { list, person } = usePerson(); if (!person) return null; const next = list[(list.indexOf(person) + 1) % list.length]; return <Band p={person} allergies={allergies} hint={list.length > 1 ? TEXT.change : undefined} onPress={list.length > 1 ? () => useWho.setState({ id: next.id }) : undefined} />; }
const STATE: Record<string, [string, string]> = { BOOKED: [TEXT.booked, c.brand], CHECKED_IN: [TEXT.checkedIn, c.green], IN_CONSULTATION: [COMMON.withTheDoctor, c.green], COMPLETED: [COMMON.done, c.soft], NO_SHOW: [TEXT.missed, c.soft], CANCELLED: [COMMON.cancelled, c.soft] };
export function Home() {
  const nav = useNavigation<any>(); const { person } = usePerson(); const visits = useGet<any[]>('/my/appointments'); const news = useGet('/notifications?limit=1&unread=true'); const bills = useGet('/my/billing'); const h = useGet('/hospital'); const now = hour(new Date().toISOString()); const open = (visits.data ?? []).filter((a) => a.patientId === person?.id && ['BOOKED', 'CHECKED_IN', 'IN_CONSULTATION'].includes(a.status) && dayKey(a.startsAt) >= today()).sort((a, b) => (a.startsAt < b.startsAt ? -1 : 1))[0]; const due = (bills.data?.invoices ?? []).reduce((n: number, i: any) => n + i.duePaise, 0);
  return <Screen top onRefresh={refreshAll}><H big>{now < 12 ? TEXT.goodMorning : now < 17 ? TEXT.goodAfternoon : TEXT.goodEvening}, {person?.name.split(' ')[0]}</H><Who />
    {open ? <Box><T color={c.soft}>{TEXT.nextVisit}</T><T bold size="title">{near(open.startsAt)}</T><T>{open.doctor}</T>{open.token && <T bold>{TEXT.yourToken} {open.token}</T>}<Button small kind="quiet" label={TEXT.details} onPress={() => nav.navigate('Visits')} /></Box> : null}
    {due > 0 && <Box><T bold>{rupees(due)} {TEXT.toPay}</T><Button small label={TEXT.seeTheBill} onPress={() => nav.navigate('Bills')} /></Box>}
    <Button label={COMMON.bookAVisit} onPress={() => nav.navigate('Doctors')} />
    <View><Item title={COMMON.notifications} right={news.data?.unread ? COMMON.newText(news.data.unread) : TEXT.noneNew} onPress={() => nav.navigate('Notifications')} /><Item title={TEXT.reportsAndPrescriptions} right={COMMON.open} onPress={() => nav.navigate('Records')} /><Item title={TEXT.hospitalOpeningHoursMap} right={COMMON.open} onPress={() => nav.navigate('Contact')} /></View>
    {h.data?.emergencyPhone && <Button kind="danger" label={TEXT.emergencyCall(h.data.emergencyPhone)} onPress={() => Linking.openURL(`tel:${h.data.emergencyPhone.replace(/[^\d+]/g, '')}`)} />}</Screen>;
}
export function Doctors() {
  const nav = useNavigation<any>(); const [q, setQ] = useState(''); const [d, setD] = useState(''); const list = useGet<any[]>('/doctors'); const t = q.trim().toLowerCase(); const departments = [...new Map((list.data ?? []).map((x) => [x.departmentId, x.department])).entries()];
  return <Screen onRefresh={refreshAll}><Field label={TEXT.nameOrSubject} value={q} onChangeText={setQ} placeholder={TEXT.heartChildrenAName} autoCorrect={false} />{departments.length > 1 && <Choose label={TEXT.department} value={d} onChange={setD} options={[{ value: '', label: TEXT.all }, ...departments.map(([value, label]) => ({ value, label }))]} />}
    <Loaded q={list}>{(l) => { const found = l.filter((x) => (!d || x.departmentId === d) && (!t || [x.name, x.department, ...x.specialities].some((s: string) => s.toLowerCase().includes(t)))); return found.length ? <View>{found.map((x) => <Item key={x.id} title={x.name} detail={`${x.department}${x.specialities.length ? `, ${x.specialities.join(', ')}` : ''}\n${x.qualifications.join(', ')}; ${x.languages.join(', ')}`} right={rupees(x.consultationFeePaise).replace(/\.00$/, '')} onPress={() => nav.navigate('Doctor', { id: x.id })} />)}</View> : <T>{TEXT.nobodyFitsTryAnotherWord}</T>; }}</Loaded></Screen>;
}
export function Doctor() {
  const { id, at } = useRoute<any>().params; const nav = useNavigation<any>(); const { person } = usePerson(); const list = useGet<any[]>('/doctors'); const d = list.data?.find((x) => x.id === id); const [day, setDay] = useState(at ? dayKey(at) : today()); const [pick, setPick] = useState<string | undefined>(at); const [open, setOpen] = useState(false); const [reason, setReason] = useState(''); const slots = useGet<any[]>(`/doctors/${id}/slots?day=${day}`, 30_000); const send = useSend(); const taken = !!pick && !!slots.data && !slots.data.some((s) => s.startsAt === pick && s.free);
  useEffect(() => { if (taken && !send.isPending && !send.isSuccess) setPick(undefined); }, [taken]); const parts: [string, (h: number) => boolean][] = [[COMMON.morning, (h) => h < 12], [TEXT.afternoon, (h) => h >= 12 && h < 17], [COMMON.evening, (h) => h >= 17]];
  if (!d) return <Screen><Loaded q={list}>{() => <T>{TEXT.thisDoctorCannotBeBookedIn}</T>}</Loaded></Screen>;
  return <Screen onRefresh={refreshAll} footer={<><Failed e={send} /><Button label={pick ? TEXT.book(near(pick).replace(/^To/, 'to')) : COMMON.chooseATime} disabled={!pick || !person} busy={send.isPending} onPress={() => send.mutate({ path: '/my/appointments', body: { patientId: person!.id, doctorId: id, startsAt: pick, ...(reason.trim() ? { reason: reason.trim() } : {}) } }, { onSuccess: () => nav.navigate('Tabs', { screen: 'Visits' }) })} /></>}>
    <View><H big>{d.name}</H><T color={c.soft}>{d.department}{TEXT.consultation} {rupees(d.consultationFeePaise).replace(/\.00$/, '')}{TEXT.paidAtTheHospitalOrIn}</T></View><Who />
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}><Choose value={day} onChange={(v) => { setDay(v); setPick(undefined); }} options={[...Array.from({ length: 14 }, (_, n) => plus(today(), n)), ...(day > plus(today(), 13) ? [day] : [])].map((value) => ({ value, label: dayName(value) }))} /></ScrollView>
    <Button small kind="quiet" label={open ? TEXT.closeCalendar : TEXT.openCalendar} onPress={() => setOpen(!open)} />{open && <Calendar key={day} value={day} min={today()} max={plus(today(), 90)} onChange={(v) => { setDay(v); setPick(undefined); setOpen(false); }} />}
    {at && !pick && day === dayKey(at) && <Box>{TEXT.thisTimeWasTakenInThe}</Box>}
    <Loaded q={slots}>{(l) => l.some((s) => s.free) ? <>{parts.map(([name, fits]) => { const x = l.filter((s) => fits(hour(s.startsAt))); return x.length ? <Choose key={name} label={name} value={pick} onChange={setPick} options={x.map((s) => ({ value: s.startsAt, label: time(s.startsAt), off: !s.free }))} /> : null; })}</> : <T>{l.length ? TEXT.everythingIsTakenOnThisDay : TEXT.noConsultingHoursOnThisDay}</T>}</Loaded>
    <Field label={TEXT.reasonIfYouWantToTell} value={reason} onChangeText={setReason} maxLength={200} /><T size="small" color={c.soft}>{TEXT.youCanCancelUntil2Hours}</T></Screen>;
}
export function Visits() {
  const nav = useNavigation<any>(); const { list } = usePerson(); const q = useGet<any[]>('/my/appointments'); const send = useSend(); const soon = (a: any) => ['BOOKED', 'CHECKED_IN', 'IN_CONSULTATION'].includes(a.status) && dayKey(a.startsAt) >= today(); const name = (a: any) => (list.length > 1 ? `${a.patient.name}. ` : '');
  return <Screen top onRefresh={refreshAll}><H big>{COMMON.visits}</H><Button label={COMMON.bookAVisit} onPress={() => nav.navigate('Doctors')} /><Failed e={send} /><Loaded q={q}>{(l) => <>
    {l.filter(soon).reverse().map((a) => <Box key={a.id}><T bold size="title">{near(a.startsAt)}</T><T>{name(a)}{a.doctor}</T><T bold color={STATE[a.status][1]}>{STATE[a.status][0]}{a.token ? TEXT.token(a.token) : ''}</T>{a.status === 'BOOKED' && Date.parse(a.startsAt) - Date.now() > 7_200_000 && <Button small kind="quiet" label={TEXT.cancelThisVisit} busy={send.isPending && send.variables?.path.includes(a.id)} onPress={() => confirm(TEXT.cancelThisVisit2, `${near(a.startsAt)}, ${a.doctor}`, TEXT.cancelVisit, () => send.mutate({ path: `/my/appointments/${a.id}/cancel` }))} />}</Box>)}
    {!l.some(soon) && <T>{TEXT.noVisitsBooked}</T>}{l.some((a) => !soon(a)) && <H>{COMMON.earlier}</H>}<View>{l.filter((a) => !soon(a)).map((a) => <Item key={a.id} title={near(a.startsAt)} detail={`${name(a)}${a.doctor}`} right={a.status === 'COMPLETED' ? TEXT.giveFeedback : a.status === 'BOOKED' ? TEXT.missed : STATE[a.status][0]} tone={a.status === 'COMPLETED' ? c.brand : c.soft} onPress={a.status === 'COMPLETED' ? () => { useWho.setState({ id: a.patientId }); nav.navigate('Feedback', { encounterId: a.encounterId }); } : undefined} />)}</View></>}</Loaded></Screen>;
}
