import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SQLiteProvider } from 'expo-sqlite';
import { runMigrations } from './src/database/migrations';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return (
    <SQLiteProvider databaseName="viva_fit.db" onInit={runMigrations}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </SQLiteProvider>
  );
}