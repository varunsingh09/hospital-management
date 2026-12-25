import { existsSync } from 'node:fs';
import type { ExpoConfig } from 'expo/config';
// One project, two apps: EXPO_PUBLIC_APP is set by run.mjs. Only what is listed under "extra" can be read inside the app.
const env = process.env; const app = env.EXPO_PUBLIC_APP === 'staff' ? 'staff' : 'patient'; const staff = app === 'staff'; const hospital = env.PUBLIC_PRODUCT_NAME || 'Hospital'; const website = env.APP_ON_WEBSITE === '1';
const id = `${env.APP_ID || 'com.example.hospital'}.${app}`; const ink = staff ? '#0a2b29' : '#0f6b66'; const android = `./firebase/${app}-google-services.json`; const ios = `./firebase/${app}-GoogleService-Info.plist`; const push = existsSync(android) || existsSync(ios);
const config: ExpoConfig = {
  name: staff ? `${hospital} Staff` : hospital, slug: `hospital-${app}`, scheme: `hospital${app}`, version: env.APP_VERSION || '1.0.0', orientation: 'portrait', userInterfaceStyle: 'light', icon: `./assets/${app}-icon.png`,
  ios: { bundleIdentifier: id, supportsTablet: true, infoPlist: { LSApplicationQueriesSchemes: ['tez', 'phonepe', 'paytmmp'], ITSAppUsesNonExemptEncryption: false }, ...(existsSync(ios) ? { googleServicesFile: ios } : {}) },
  android: { package: id, allowBackup: false, adaptiveIcon: { foregroundImage: `./assets/${app}-foreground.png`, backgroundColor: ink }, blockedPermissions: ['android.permission.RECORD_AUDIO'], ...(existsSync(android) ? { googleServicesFile: android } : {}) },
  web: { favicon: './assets/favicon.png', output: 'single', bundler: 'metro' }, ...(website ? { experiments: { baseUrl: '/app' } } : {}),
  extra: { app, hospital, push, apiUrl: website ? '' : env.PUBLIC_API_URL || `http://localhost:${env.PORT || 4000}` },
  plugins: ['expo-font', 'expo-sharing', ['expo-secure-store', { faceIDPermission: false }], ['expo-splash-screen', { image: `./assets/${app}-splash.png`, imageWidth: 140, backgroundColor: '#ffffff' }], ...(staff ? [['expo-camera', { cameraPermission: 'The camera scans the wristband of a patient.', microphonePermission: false, recordAudioAndroid: false }] as [string, any]] : []), ...(push ? ['@react-native-firebase/app', '@react-native-firebase/messaging'] : [])],
};
export default config;
