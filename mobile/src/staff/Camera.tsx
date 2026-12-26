import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef } from 'react';
import { View } from 'react-native';
import { Button, T } from '../ui';
import { TEXT } from '../text/staff-Camera';
export function Camera({ found }: { found: (text: string) => void }) { const [allowed, ask] = useCameraPermissions(); const last = useRef(0); if (!allowed) return null; if (!allowed.granted) return <><T>{TEXT.theCameraIsNeededToRead}</T><Button label={TEXT.allowTheCamera} onPress={() => void ask()} /></>; return <View style={{ height: 300, borderRadius: 12, overflow: 'hidden' }}><CameraView style={{ flex: 1 }} barcodeScannerSettings={{ barcodeTypes: ['qr'] }} onBarcodeScanned={({ data }) => { if (Date.now() - last.current < 2500) return; last.current = Date.now(); found(data); }} /></View>; }
