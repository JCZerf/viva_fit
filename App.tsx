import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RootNavigator } from './src/navigation/RootNavigator';

import { runMigrations } from './src/database/migrations';
import { runSeed } from './src/database/seed';

import { darkTheme } from './src/config/colors';

import { AuthProvider } from './src/context/AuthContext';

function AppContent() {

  const [isDbReady, setIsDbReady] =
    useState(false);

  useEffect(() => {

    async function initializeDb() {

      try {

        await runMigrations();

        await runSeed();

        setIsDbReady(true);

      } catch (error) {

        console.error(
          'Erro ao inicializar banco:',
          error
        );
      }
    }

    initializeDb();

  }, []);

  if (!isDbReady) {

    return (
      <SafeAreaProvider>

        <View
          style={{
            flex: 1,
            backgroundColor:
              darkTheme.background,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >

          <ActivityIndicator
            size="large"
            color={darkTheme.primary}
          />

        </View>

      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>

      <AuthProvider>

        <RootNavigator />

      </AuthProvider>

    </SafeAreaProvider>
  );
}
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return <AppContent />;
}