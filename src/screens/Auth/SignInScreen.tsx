import React from 'react';
import {
  Text,
  SafeAreaView,
} from 'react-native';
import { PrimaryButton } from '../../components';
import { createAuthStyles } from './styles';

interface SignInScreenProps {
  navigation: any;
}

export function SignInScreen({ navigation }: SignInScreenProps) {

  const styles = createAuthStyles;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Tela de Entrar (Em desenvolvimento)</Text>
      <PrimaryButton
        label="Voltar"
        onPress={() => navigation.goBack()}
        style={styles.button}
      />
    </SafeAreaView>
  );
}
