import Constants from 'expo-constants';
const extra = (Constants.expoConfig?.extra ?? {}) as { app: 'patient' | 'staff'; hospital: string; push: boolean; apiUrl: string };
export const { hospital: HOSPITAL, push: PUSH, apiUrl: SERVER, app: APP } = extra;
