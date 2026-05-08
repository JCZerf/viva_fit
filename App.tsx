import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { RootNavigator } from './src/navigation/RootNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { runMigrations } from './src/database/migrations';
import { runSeed } from './src/database/seed';
import { darkTheme } from './src/config/colors';

function AppContent() {
  // false = banco ainda não está pronto. true = banco pronto, pode navegar.
  const [isDbReady, setIsDbReady] = useState(false);

  // useEffect com [] roda APENAS UMA VEZ quando o app abre.
  useEffect(() => {
    async function initializeDb() {
      try {
        // 1) Cria as tabelas (se não existirem).
        await runMigrations();
        // 2) Popula o catálogo com dados iniciais (se estiver vazio).
        await runSeed();
        // 3) Banco pronto — libera a navegação.
        setIsDbReady(true);
      } catch (error) {
        console.error('Erro ao inicializar banco:', error);
      }
    }

    initializeDb();
  }, []);

  // Enquanto o banco carrega, mostra spinner centralizado.
  if (!isDbReady) {
    return (
      <SafeAreaProvider>
        <View style={{ flex: 1, backgroundColor: darkTheme.background, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={darkTheme.primary} />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <RootNavigator />
    </SafeAreaProvider>
  );
}

export default function App() {
  return <AppContent />;
}

{/*Navegação com SafeAreaProvider para garantir que as 
  telas respeitem a area do topo do dispositivo.*/}