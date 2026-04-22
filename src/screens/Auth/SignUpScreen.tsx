import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { PrimaryButton } from '../../components';
import { spacing, typography } from '../../config/styles';

interface SignUpScreenProps {
  navigation: any;
}

export function SignUpScreen({ navigation }: SignUpScreenProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
    },
    text: {
      fontSize: typography.fontSize.lg,
      color: theme.text,
      marginBottom: spacing['2xl'],
    },
    button: {
      marginTop: spacing.lg,
      width: 200,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Tela de Criar Conta (Em desenvolvimento)</Text>
      <PrimaryButton
        label="Voltar"
        onPress={() => navigation.goBack()}
        style={styles.button}
      />
    </SafeAreaView>
  );
}
