import React from 'react';
import {
  Text,
  SafeAreaView,
} from 'react-native';
import { PrimaryButton } from '../../components';
import { createAuthStyles } from './styles';

interface SignUpScreenProps {
  navigation: any;
}

export function SignUpScreen({ navigation }: SignUpScreenProps) {
  const styles = createAuthStyles;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Tela de Criar Conta (Em desenvolvimento)</Text>
      <PrimaryButton
        label="Voltar"
        onPress={() => navigation.navigate('Home')}
        style={styles.button}
      />
    </SafeAreaView>
  );
}
