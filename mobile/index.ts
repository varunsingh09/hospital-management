import { registerRootComponent } from 'expo';
import { ComponentType, createElement, useEffect, useState } from 'react';
import { loadBrand } from './src/brand';
function Start() {
  const [App, setApp] = useState<ComponentType | null>(null);
  // Only the chosen app gets into the build. It is loaded after the colour, because its styles are made from the colour.
  useEffect(() => { void loadBrand().then(() => { if (process.env.EXPO_PUBLIC_APP === 'staff') setApp(() => require('./src/staff/App').default); else setApp(() => require('./src/patient/App').default); }); }, []);
  return App && createElement(App);
}
registerRootComponent(Start);
