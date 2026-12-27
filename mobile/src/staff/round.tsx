/** The medicine round: what is due in my ward, and one dose with the wristband. */
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { View } from 'react-native';
import { useGet, useSend } from '../api';
import { clock } from '../format';
import { Box, Button, c, Choose, Failed, Field, H, Item, Loaded, Screen, T } from '../ui';
import { Camera } from './Camera';
import { refreshAll } from './lists';
import { TEXT } from '../text/staff-round';
const at = (t: string) => clock(Math.floor(((new Date(t).getTime() + 19_800_000) % 86_400_000) / 60_000));
export function Round() {
  const nav = useNavigation<any>(); const q = useGet('/medicine-round', 60_000);
  return <Screen onRefresh={refreshAll}><Loaded q={q}>{(r) => (!r.wards.length ? <T>{TEXT.noWards}</T> : !r.patients.length ? <T>{TEXT.nothingDue}</T> : <>{r.patients.map((x: any) => <View key={x.admissionId} style={{ gap: 6 }}><H>{TEXT.bed(x.ward, x.bed, x.patient.name)}</H>{x.allergies.length > 0 && <T bold color={c.red}>{TEXT.allergyTo(x.allergies.join(', '))}</T>}<View>{[...x.due, ...x.whenNeeded].map((o: any) => <Item key={`${o.id}${o.dueAt ?? ''}`} title={`${o.name}, ${o.dose}`} detail={o.dueAt ? at(o.dueAt) : `${o.reason}${o.from ? `, ${TEXT.mayAgain(at(o.from))}` : ''}`} right={o.dueAt ? (TEXT as any)[o.state] : TEXT.whenNeeded} tone={o.state === 'LATE' ? c.red : o.state === 'DUE' ? c.green : c.soft} onPress={() => nav.navigate('Dose', { id: o.id, dueAt: o.dueAt, name: x.patient.name })} />)}</View></View>)}</>)}</Loaded></Screen>;
}
export function Dose() {
  const { id, dueAt, name } = useRoute<any>().params; const nav = useNavigation<any>(); const q = useGet('/medicine-round', 15_000); const me = useGet('/me'); const send = useSend(); const [band, setBand] = useState(''); const [status, setStatus] = useState('GIVEN'); const [note, setNote] = useState('');
  return <Screen><Loaded q={q}>{(r) => { const o = r.patients.flatMap((x: any) => [...x.due, ...x.whenNeeded]).find((x: any) => x.id === id && (x.dueAt ?? undefined) === dueAt); if (!o) return <T>{TEXT.nothingDue}</T>; const looked = o.check && (o.check.dueAt ?? undefined) === dueAt; const mine = looked && o.check.byId === me.data?.id; const wait = o.highRisk && !looked; const no = status === 'GIVEN' && (wait || mine || o.allergy);
    return <><H>{o.name}, {o.dose}</H><T>{name}{dueAt ? `, ${at(dueAt)}` : ''}</T>{!!o.instructions && <T>{o.instructions}</T>}{o.allergy && <Box tone="bad">{TEXT.stopAllergy}</Box>}{o.highRisk && (looked ? <T>{mine ? TEXT.youLooked : TEXT.lookedBy(o.check.by)}</T> : <Box><T>{TEXT.highRisk}</T><Button kind="quiet" label={TEXT.secondLook} busy={send.isPending} onPress={() => send.mutate({ path: `/medicine-orders/${id}/check`, body: { dueAt } })} /></Box>)}
      <Camera found={(t) => setBand(t.trim().toUpperCase())} /><Field label={TEXT.wristband} value={band} onChangeText={setBand} autoCapitalize="characters" autoCorrect={false} /><Choose label={TEXT.whatHappened} value={status} onChange={setStatus} options={[['GIVEN', TEXT.given], ['HELD', TEXT.held], ['REFUSED', TEXT.refused], ['NOT_AVAILABLE', TEXT.notAvailable]].map(([value, label]) => ({ value, label }))} /><Field label={TEXT.note} value={note} onChangeText={setNote} /><T size="small" color={c.soft}>{TEXT.noteAbout}</T><Failed e={send} /><Button label={TEXT.save} disabled={!!no} busy={send.isPending} onPress={() => send.mutate({ path: `/medicine-orders/${id}/doses`, body: { status, dueAt, wristband: band || undefined, note: note || undefined } }, { onSuccess: () => nav.goBack() })} /></>; }}</Loaded></Screen>;
}
