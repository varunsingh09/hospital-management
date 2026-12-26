import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HOSPITAL } from '../config';
import { Shell, stackLook, tabLook, theme } from '../shell';
import { Loaded, Screen } from '../ui';
import { AddPerson, Login } from './start';
import { Doctor, Doctors, Home, Visits } from './visits';
import { Bill, Bills, Records, Report } from './records';
import { Contact, Feedback, Notifications, Privacy, Profile } from './profile';
import { usePerson, wish } from './who';
import { COMMON } from '../text/common';
export type Routes = { Tabs: undefined; Doctors: undefined; Doctor: { id: string; at?: string }; Report: { id: string }; Bill: { id: string }; AddPerson: undefined; Notifications: undefined; Privacy: undefined; Feedback: { encounterId?: string } | undefined; Contact: undefined };
const Stack = createNativeStackNavigator<Routes>(); const Tab = createBottomTabNavigator(); const ICONS: Record<string, any> = { Home: 'home-outline', Visits: 'calendar-outline', Records: 'document-text-outline', Bills: 'card-outline', Profile: 'person-outline' };
function Tabs() { const { bottom } = useSafeAreaInsets(); return <Tab.Navigator screenOptions={({ route }) => ({ ...tabLook(bottom), tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? ICONS[route.name].replace('-outline', '') : ICONS[route.name]} color={color} size={size} /> })}><Tab.Screen name="Home" component={Home} /><Tab.Screen name="Visits" component={Visits} /><Tab.Screen name="Records" component={Records} /><Tab.Screen name="Bills" component={Bills} /><Tab.Screen name="Profile" component={Profile} /></Tab.Navigator>; }
function Inside() {
  const { q, list } = usePerson(); const [first] = useState(() => { const w = wish.now; wish.now = null; return w; }); if (!q.data) return <Screen top><Loaded q={q}>{() => null}</Loaded></Screen>; if (!list.length) return <AddPerson first />;
  const routes = [{ name: 'Tabs' as const }, ...(first ? [{ name: 'Doctor' as const, params: { id: first.doctor, at: first.at } }] : [])];
  return <NavigationContainer theme={theme} documentTitle={{ formatter: () => HOSPITAL }} initialState={{ routes, index: routes.length - 1 }}><Stack.Navigator screenOptions={stackLook}><Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} /><Stack.Screen name="Doctors" component={Doctors} options={{ title: COMMON.bookAVisit }} /><Stack.Screen name="Doctor" component={Doctor} options={{ title: COMMON.chooseATime }} /><Stack.Screen name="Report" component={Report} /><Stack.Screen name="Bill" component={Bill} /><Stack.Screen name="AddPerson" component={AddPerson} options={{ title: COMMON.addAPerson }} /><Stack.Screen name="Notifications" component={Notifications} /><Stack.Screen name="Privacy" component={Privacy} options={{ title: COMMON.privacyAndConsent }} /><Stack.Screen name="Feedback" component={Feedback} /><Stack.Screen name="Contact" component={Contact} options={{ title: COMMON.theHospital }} /></Stack.Navigator></NavigationContainer>;
}
export default function App() { return <Shell login={<Login />} inside={<Inside />} />; }
