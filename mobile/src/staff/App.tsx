import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api, enter, logOut, useGet } from '../api';
import { Shell, stackLook, tabLook, theme } from '../shell';
import { Box, Button, Field, Loaded, Mark, Screen, T } from '../ui';
import { Me, Notifications } from './me';
import { Order, Patient, Patients, Scan, Today, Wards } from './lists';
import { Note, Prescribe, Tests, Visit, Vitals } from './visit';
export type Routes = { Tabs: undefined; Patient: { id: string }; Visit: { id: string }; Vitals: { id: string }; Note: { id: string; kind: string }; Prescribe: { id: string }; Tests: { id: string }; Order: { id: string }; Scan: undefined; Notifications: undefined };
const Stack = createNativeStackNavigator<Routes>(); const Tab = createBottomTabNavigator(); const ICONS: Record<string, any> = { Today: 'calendar-outline', Patients: 'people-outline', Wards: 'bed-outline', Me: 'person-outline' };
export const useCan = () => { const me = useGet('/me').data; return (x: string, operation?: 'create' | 'update') => !!me?.permissions.includes(x) && !(operation && me.off?.includes(`${x}:${operation}`)); };
function Tabs() { const { bottom } = useSafeAreaInsets(); const can = useCan(); return <Tab.Navigator screenOptions={({ route }) => ({ ...tabLook(bottom), tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? ICONS[route.name].replace('-outline', '') : ICONS[route.name]} color={color} size={size} /> })}>{can('appointments.read') && <Tab.Screen name="Today" component={Today} />}{can('patients.read') && <Tab.Screen name="Patients" component={Patients} />}{can('admissions.read') && <Tab.Screen name="Wards" component={Wards} />}<Tab.Screen name="Me" component={Me} /></Tab.Navigator>; }
function Login() {
  const hospital = useGet('/hospital');
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [step, setStep] = useState<string | null>(null); const [code, setCode] = useState(''); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  const run = async (f: () => Promise<any>) => { setBusy(true); setError(''); try { const r = await f(); if (r.mfa === 'CODE') { setStep(r.mfaToken); setPassword(''); } else if (r.mfa) setError('Two-step login has to be set up first. Please log in once in the panel on a computer.'); else await enter(r); } catch (e: any) { setError(e.message); } finally { setBusy(false); } };
  const first = () => run(() => api('POST', '/auth/staff/login', { email: email.trim().toLowerCase(), password })); const second = () => run(() => api('POST', '/auth/staff/mfa', { mfaToken: step, code: code.trim() }));
  return <Screen top><Mark name={hospital.data?.name} /><T>For staff</T>{!step ? <><Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" autoComplete="email" /><Field label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="current-password" onSubmitEditing={first} />{!!error && <Box tone="bad">{error}</Box>}<Button label="Log in" disabled={!email || !password} busy={busy} onPress={first} /></> : <><T>Enter the six digits from your authenticator app, or a recovery code.</T><Field label="Code" value={code} onChangeText={setCode} autoCapitalize="none" autoCorrect={false} autoComplete="one-time-code" autoFocus onSubmitEditing={second} />{!!error && <Box tone="bad">{error}</Box>}<Button label="Continue" disabled={code.trim().length < 6} busy={busy} onPress={second} /><Button kind="quiet" label="Back" onPress={() => { setStep(null); setCode(''); setError(''); }} /></>}</Screen>;
}
function Inside() {
  const me = useGet('/me'); if (!me.data) return <Screen top><Loaded q={me}>{() => null}</Loaded>{me.isError && <Button kind="quiet" label="Log out" onPress={logOut} />}</Screen>; if (me.data.role === 'PATIENT') return <Screen top><T>This app is for staff.</T><Button label="Log out" onPress={logOut} /></Screen>;
  return <NavigationContainer theme={theme} documentTitle={{ enabled: false }}><Stack.Navigator screenOptions={stackLook}><Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} /><Stack.Screen name="Patient" component={Patient} /><Stack.Screen name="Visit" component={Visit} /><Stack.Screen name="Vitals" component={Vitals} /><Stack.Screen name="Note" component={Note} /><Stack.Screen name="Prescribe" component={Prescribe} options={{ title: 'Prescription' }} /><Stack.Screen name="Tests" component={Tests} options={{ title: 'Order tests' }} /><Stack.Screen name="Order" component={Order} options={{ title: 'Laboratory' }} /><Stack.Screen name="Scan" component={Scan} options={{ title: 'Scan a wristband' }} /><Stack.Screen name="Notifications" component={Notifications} /></Stack.Navigator></NavigationContainer>;
}
export default function App() { return <Shell login={<Login />} inside={<Inside />} />; }
