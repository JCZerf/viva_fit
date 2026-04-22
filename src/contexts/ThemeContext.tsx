import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme, type Theme } from '../config/colors';

type ThemeType = 'light' | 'dark' | 'auto';

interface ThemeContextType {
  theme: Theme;
  themeType: ThemeType;
  setThemeType: (type: ThemeType) => Promise<void>;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeType, setThemeTypeState] = useState<ThemeType>('auto');
  const [theme, setTheme] = useState<Theme>(lightTheme);
  const systemColorScheme = useColorScheme();
  const isDark = systemColorScheme === 'dark';

  // Carregar tema salvo do AsyncStorage
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('themePreference');
        if (savedTheme) {
          setThemeTypeState(savedTheme as ThemeType);
        }
      } catch (error) {
        console.log('Erro ao carregar tema:', error);
      }
    };
    loadTheme();
  }, []);

  // Atualizar tema baseado na preferência
  useEffect(() => {
    if (themeType === 'auto') {
      setTheme(isDark ? darkTheme : lightTheme);
    } else {
      setTheme(themeType === 'dark' ? darkTheme : lightTheme);
    }
  }, [themeType, isDark]);

  const setThemeType = async (type: ThemeType) => {
    try {
      await AsyncStorage.setItem('themePreference', type);
      setThemeTypeState(type);
    } catch (error) {
      console.log('Erro ao salvar tema:', error);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, themeType, setThemeType, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  }
  return context;
}
