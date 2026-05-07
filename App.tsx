import React from 'react';
import { StatusBar } from 'expo-status-bar';
import ProgressScreen from './src/screens/ProgressScreen'; // Importe aqui

export default function App() {
  return (
    <>
      <ProgressScreen /> 
      <StatusBar style="light" />
    </>
  );
}
