/** What both apps need around their screens: fonts, login state, queries. */
import { AtkinsonHyperlegibleNext_400Regular } from '@expo-google-fonts/atkinson-hyperlegible-next/400Regular';
import { AtkinsonHyperlegibleNext_700Bold } from '@expo-google-fonts/atkinson-hyperlegible-next/700Bold';
import { useFonts } from 'expo-font';
import { DefaultTheme } from '@react-navigation/native';
import { focusManager, QueryClientProvider } from '@tanstack/react-query';
import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque/700Bold';
import { StatusBar } from 'expo-status-bar';
import { ReactNode, useEffect } from 'react';
import { ActivityIndicator, AppState, Platform, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { queryClient, restore, useLogin } from './api';
import { startPush, stopPush } from './push';
import { c, font } from './ui';
export const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, primary: c.brand, background: c.page, card: c.page, text: c.ink, border: c.line } };
export const stackLook = { headerTintColor: c.brand, headerTitleStyle: { fontFamily: font.display, color: c.ink }, headerBackButtonDisplayMode: 'minimal' as const, headerShadowVisible: false };
export const tabLook = (bottom: number) => ({ headerShown: false, tabBarStyle: { height: 66 + bottom, paddingTop: 7, backgroundColor: c.white, borderTopWidth: 0 }, tabBarActiveTintColor: c.brand, tabBarInactiveTintColor: c.soft, tabBarLabelStyle: { fontFamily: font.bold, fontSize: 13, lineHeight: 18 } });
function Root({ login, inside }: { login: ReactNode; inside: ReactNode }) {
  const [fonts, problem] = useFonts({ BricolageGrotesque_700Bold, AtkinsonHyperlegibleNext_400Regular, AtkinsonHyperlegibleNext_700Bold }); const state = useLogin((s) => s.state); useEffect(() => { void restore(); }, []);
  useEffect(() => { if (Platform.OS === 'web') return; const s = AppState.addEventListener('change', (a) => focusManager.setFocused(a === 'active')); return () => s.remove(); }, []);
  useEffect(() => { if (state === 'in') void startPush(); else stopPush(); }, [state]);
  if (state === 'loading' || !(fonts || problem)) return <View style={{ flex: 1, justifyContent: 'center', backgroundColor: c.page }}><ActivityIndicator size="large" color={c.brand} /></View>; return <>{state === 'in' ? inside : login}</>;
}
export const Shell = (p: { login: ReactNode; inside: ReactNode }) => <SafeAreaProvider><QueryClientProvider client={queryClient}><StatusBar style="dark" /><Root {...p} /></QueryClientProvider></SafeAreaProvider>;
