import React from 'react';
import RootNavigator from './src/navigation/RootNavigator';
import { AppPreferencesProvider } from './src/context/AppPreferencesContext';

export default function App() {
  return (
    <AppPreferencesProvider>
      <RootNavigator />
    </AppPreferencesProvider>
  );
}
