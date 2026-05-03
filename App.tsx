import React from 'react';
import { RootNavigator } from './src/navigation/RootNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function AppContent() {

  return (
    <SafeAreaProvider>
      <RootNavigator />
    </SafeAreaProvider>
  );
}

export default function App() {
  return (
      <AppContent />
  );
}

{/*Navegação com SafeAreaProvider para garantir que as 
  telas respeitem a area do topo do dispositivo.*/}