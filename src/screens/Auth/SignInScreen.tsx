import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TextInput,
  Alert,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import * as SQLite from 'expo-sqlite';

import {
  Logo,
  PrimaryButton,
  SecondaryButton,
} from '../../components';

import {
  spacing,
  typography,
  borderRadius,
} from '../../config/styles';

import { useAuth } from '../../context/AuthContext';

interface SignInScreenProps {
  navigation: any;
}

const db = SQLite.openDatabaseSync(
  'vivafit.db'
);

export function SignInScreen({
  navigation,
}: SignInScreenProps) {

  const [email, setEmail] =
    useState('');

  const [senha, setSenha] =
    useState('');

  const { signIn } = useAuth();

  const realizarLogin = () => {

    if (!email || !senha) {

      Alert.alert(
        'Erro',
        'Preencha todos os campos.'
      );

      return;
    }

    try {

      const usuario: any =
        db.getFirstSync(
          `
            SELECT *
            FROM users
            WHERE email = ?
            AND senha = ?
          `,
          [email, senha]
        );

      if (usuario) {

        signIn({
          id: usuario.id,
          nome: usuario.nome,
          email: usuario.email,
          perfil: usuario.perfil,
        });

        Alert.alert(
          'Sucesso',
          'Login realizado com sucesso!'
        );

        navigation.replace('Home');
        
      } else {

        Alert.alert(
          'Erro',
          'Email ou senha inválidos.'
        );
      }

    } catch (error) {

      console.log(
        'ERRO LOGIN:',
        error
      );

      Alert.alert(
        'Erro',
        'Não foi possível realizar o login.'
      );
    }
  };

  const goToSignUp = () => {
    navigation.navigate('SignUp');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000000',
    },

    scrollContent: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal:
        spacing.lg,
      paddingVertical:
        spacing['3xl'],
    },

    logoContainer: {
      alignItems: 'center',
      marginBottom:
        spacing['2xl'],
    },

    tagline: {
      fontSize:
        typography.fontSize.sm,
      color: '#00B4A6',
      marginTop: spacing.sm,
      fontWeight: '500',
      textAlign: 'center',
    },

    title: {
      fontSize:
        typography.fontSize['2xl'],
      fontWeight: '700',
      color: '#FFFFFF',
      marginBottom: spacing.sm,
      textAlign: 'center',
    },

    subtitle: {
      fontSize:
        typography.fontSize.base,
      color: '#CCCCCC',
      textAlign: 'center',
      marginBottom:
        spacing['3xl'],
      lineHeight: 24,
    },

    formContainer: {},

    inputContainer: {
      marginBottom: spacing.lg,
    },

    label: {
      color: '#FFFFFF',
      fontSize:
        typography.fontSize.sm,
      fontWeight: '600',
      marginBottom: spacing.sm,
    },

    input: {
      backgroundColor: '#1A1A1A',
      borderWidth: 1,
      borderColor: '#333333',
      borderRadius:
        borderRadius.lg,
      paddingHorizontal:
        spacing.md,
      paddingVertical:
        spacing.md,
      color: '#FFFFFF',
      fontSize:
        typography.fontSize.base,
    },

    buttonContainer: {
      marginTop:
        spacing['2xl'],
    },

    footerText: {
      fontSize:
        typography.fontSize.xs,
      color: '#666666',
      textAlign: 'center',
      marginTop:
        spacing['2xl'],
    },
  });

  return (
    <SafeAreaView
      style={styles.container}
    >

      <ScrollView
        contentContainerStyle={
          styles.scrollContent
        }
        showsVerticalScrollIndicator={
          false
        }
      >

        <View
          style={styles.logoContainer}
        >

          <Logo size="large" />

          <Text style={styles.tagline}>
            Treine. Evolua. Supere-se.
          </Text>

        </View>

        <Text style={styles.title}>
          Entrar
        </Text>

        <Text
          style={styles.subtitle}
        >
          Faça login para acessar
          sua conta.
        </Text>

        <View
          style={styles.formContainer}
        >

          <View
            style={styles.inputContainer}
          >

            <Text style={styles.label}>
              Email
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Digite seu email"
              placeholderTextColor="#666666"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

          </View>

          <View
            style={styles.inputContainer}
          >

            <Text style={styles.label}>
              Senha
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Digite sua senha"
              placeholderTextColor="#666666"
              secureTextEntry
              value={senha}
              onChangeText={setSenha}
            />

          </View>

        </View>

        <View
          style={styles.buttonContainer}
        >

          <PrimaryButton
            label="Entrar"
            onPress={realizarLogin}
            style={{
              marginBottom:
                spacing.md,
            }}
          />

          <SecondaryButton
            label="Criar Conta"
            onPress={goToSignUp}
          />

        </View>

        <Text
          style={styles.footerText}
        >
          © 2026 VivaFit. Todos os
          direitos reservados.
        </Text>

      </ScrollView>

    </SafeAreaView>
  );
}