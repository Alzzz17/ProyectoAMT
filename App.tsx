import { StatusBar } from 'expo-status-bar';
import React from 'react';

import { AppProvider } from './src/context';
import { AppNavigator } from './src/navigation';

export default function App() {
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </AppProvider>
  );
}
