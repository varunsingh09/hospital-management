import { NavigationContext } from '@react-navigation/native';
import { useContext, useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { api, enter, logOut, useGet, useSend } from '../api';
import { DateField } from '../calendar';
import { plus, readDate, today } from '../format';
import { Box, Button, c, Choose, Failed, Field, H, Mark, Screen, Select, T } from '../ui';
import { useWho, wish } from './who';
import { COMMON } from '../text/common';
import { TEXT } from '../text/patient-start';
export function Login() {
  const hospital = useGet('/hospital');
  const [mobile, setMobile] = useState(''); const [code, setCode] = useState(''); const [sent, setSent] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [wait, setWait] = useState(0); const good = /^[6-9]\d{9}$/.test(mobile);
  useEffect(() => { if (!wait) return; const t = setTimeout(() => setWait(wait - 1), 1000); return () => clearTimeout(t); }, [wait]);
  const run = async (f: () => Promise<unknown>) => { setBusy(true); setError(''); try { await f(); } catch (e: any) { setError(e.message); } finally { setBusy(false); } };
  const ask = () => run(async () => { await api('POST', '/auth/patient/code', { mobile: `+91${mobile}` }); setSent(true); setCode(''); setWait(30); }); const check = () => run(async () => enter(await api('POST', '/auth/patient/login', { mobile: `+91${mobile}`, code })));
  return <Screen top><Mark name={hospital.data?.name} />{wish.now && <Box>{TEXT.toBookThisTimeLogIn}</Box>}
    {!sent ? <><T>{TEXT.enterYourMobileNumberWeSend}</T><Field label={TEXT.mobileNumber} value={mobile} onChangeText={(t) => setMobile(t.replace(/\D/g, '').replace(/^(0|91)(?=\d{10})/, '').slice(0, 10))} keyboardType="phone-pad" autoComplete="tel-national" textContentType="telephoneNumber" onSubmitEditing={() => good && ask()} />{!!error && <Box tone="bad">{error}</Box>}<Button label={TEXT.sendCode} disabled={!good} busy={busy} onPress={ask} /></>
      : <><T>{TEXT.weSentACodeTo91} {mobile.slice(0, 5)} {mobile.slice(5)}.</T><Field label={TEXT.sixDigits} value={code} onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 6))} keyboardType="number-pad" autoComplete="sms-otp" textContentType="oneTimeCode" autoFocus onSubmitEditing={() => code.length === 6 && check()} />{!!error && <Box tone="bad">{error}</Box>}<Button label={COMMON.logIn} disabled={code.length !== 6} busy={busy} onPress={check} /><Button kind="quiet" label={wait ? TEXT.sendAgainInSeconds(wait) : TEXT.sendTheCodeAgain} disabled={!!wait || busy} onPress={ask} /><Button kind="quiet" label={TEXT.otherNumber} onPress={() => { setSent(false); setError(''); }} /></>}
    <T size="small" color={c.soft}>{TEXT.neverGiveThisCodeToAnyone}</T></Screen>;
}
const RELATIONS = [TEXT.self, TEXT.wife, TEXT.husband, TEXT.son, TEXT.daughter, TEXT.mother, TEXT.father, TEXT.other].map((value) => ({ value, label: value === TEXT.self ? TEXT.myself : value }));
export function AddPerson({ first }: { first?: boolean }) {
  const nav = useContext(NavigationContext); /* none for the very first person */ const [known, setKnown] = useState<'new' | 'known'>('new'); const [name, setName] = useState(''); const [uhid, setUhid] = useState(''); const [born, setBorn] = useState(''); const [gender, setGender] = useState<string>(); const [relation, setRelation] = useState(first ? TEXT.self : ''); const [ok, setOk] = useState(false); const [tried, setTried] = useState(false); const send = useSend(); const day = readDate(born); const hospital = useGet('/hospital');
  const ready = !!day && !!relation && (known === 'known' ? uhid.trim().length > 5 : name.trim().length > 1 && !!gender && ok);
  const save = () => { setTried(true); if (!ready) return; send.mutate(known === 'known' ? { path: '/my/patients/claim', body: { uhid: uhid.trim(), dateOfBirth: day, relation } } : { path: '/my/patients', body: { name: name.trim(), gender, dateOfBirth: day, relation, consent: true } }, { onSuccess: (p) => { useWho.setState({ id: p.id }); nav?.goBack(); } }); };
  return <Screen top={first} footer={<Button label={known === 'known' ? TEXT.connectRecord : TEXT.register} busy={send.isPending} onPress={save} />}>{first && <><H big>{TEXT.whoIsThePatient}</H><T>{TEXT.youCanAddYourFamilyLater}</T></>}
    <Choose value={known} onChange={setKnown} options={[{ value: 'new', label: TEXT.newHere }, { value: 'known', label: TEXT.hasAPatientNumber }]} />
    {known === 'known' ? <Field label={TEXT.patientNumberUhid} value={uhid} onChangeText={setUhid} autoCapitalize="characters" autoCorrect={false} hint={TEXT.onTheWristbandOnBillsAnd} error={tried && uhid.trim().length <= 5 ? TEXT.enterTheNumber : undefined} /> : <><Field label={TEXT.fullName} value={name} onChangeText={setName} autoComplete="name" maxLength={100} error={tried && name.trim().length < 2 ? TEXT.enterTheName : undefined} /><Select label={TEXT.gender} placeholder={TEXT.selectGender} value={gender} onChange={setGender} options={[{ value: 'FEMALE', label: TEXT.female }, { value: 'MALE', label: TEXT.male }, { value: 'OTHER', label: TEXT.other }]} error={tried && !gender ? TEXT.selectTheGender : undefined} /></>}
    <DateField label={TEXT.dateOfBirth} value={born} onChange={setBorn} min={plus(today(), -44_000)} max={today()} yearFirst error={tried && !day ? TEXT.enterItAs12041988 : undefined} /><Choose label={TEXT.thisPersonIs} value={relation} onChange={setRelation} options={RELATIONS} />{tried && !relation && <T size="small" color={c.red}>{TEXT.chooseOne}</T>}
    {known === 'new' && <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: ok }} aria-checked={ok} onPress={() => setOk(!ok)} style={{ flexDirection: 'row', gap: 12, paddingVertical: 8 }}><View style={{ width: 28, height: 28, borderRadius: 6, borderWidth: 2, borderColor: tried && !ok ? c.red : c.brand, backgroundColor: ok ? c.brand : c.white, alignItems: 'center', justifyContent: 'center' }}>{ok && <T bold color={c.white} style={{ lineHeight: 24 }}>✓</T>}</View><T style={{ flex: 1 }}>{TEXT.iAgreeThat} {hospital.data?.name ?? TEXT.theHospital} {TEXT.keepsAMedicalRecordForThe}</T></Pressable>}
    <Failed e={send} />{first && <Button kind="quiet" label={COMMON.logOut} onPress={logOut} />}</Screen>;
}
