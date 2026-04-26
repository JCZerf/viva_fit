import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { RootNavigator } from './src/navigation/RootNavigator';

function AppContent() {

  return (
    <>
      <RootNavigator />
      <StatusBar />
    </>
  );
}

export default function App() {
  return (
      <AppContent />
  );
}
