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

{/*Se tivessemos apenas importando o arquivo de style, não precisaria chamar dentro do componente. Mas como dentro do 
  arquivo de estyle estamos usando o "theme", precisamos chamar o "style" dentro do componente, passando como parametro 
  o "theme". */}
export function SignUpScreen({ navigation }: SignUpScreenProps) {
  const styles = createAuthStyles;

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
