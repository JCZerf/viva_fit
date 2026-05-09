import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TextInput,
  Alert,
  StyleSheet,
  TouchableOpacity,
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

interface SignUpScreenProps {
  navigation: any;
}

const db = SQLite.openDatabaseSync(
  'vivafit.db'
);

export function SignUpScreen({
  navigation,
}: SignUpScreenProps) {

  const [nome, setNome] = useState('');

  const [
    dataNascimento,
    setDataNascimento,
  ] = useState('');

  const [email, setEmail] = useState('');

  const [senha, setSenha] = useState('');

  const [perfil, setPerfil] = useState<
    'COMUM' | 'ADMIN'
  >('COMUM');

  const [pesoAtual, setPesoAtual] =
    useState('');

  const [cargo, setCargo] =
    useState('');

  const realizarCadastro = () => {

    if (
      !nome ||
      !dataNascimento ||
      !email ||
      !senha
    ) {

      Alert.alert(
        'Erro',
        'Preencha todos os campos.'
      );

      return;
    }

    if (
      perfil === 'COMUM' &&
      !pesoAtual
    ) {

      Alert.alert(
        'Erro',
        'Informe o peso atual.'
      );

      return;
    }

    if (
      perfil === 'ADMIN' &&
      !cargo
    ) {

      Alert.alert(
        'Erro',
        'Informe o cargo.'
      );

      return;
    }

    try {

      const usuarioExistente =
        db.getFirstSync(
          `
            SELECT *
            FROM users
            WHERE email = ?
          `,
          [email]
        );

      if (usuarioExistente) {

        Alert.alert(
          'Erro',
          'Este email já está cadastrado.'
        );

        return;
      }

      db.runSync(
        `
          INSERT INTO users
          (
            nome,
            email,
            senha,
            data_nasc,
            peso_atual,
            cargo,
            perfil
          )
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `,
        [
          nome,
          email,
          senha,
          dataNascimento,
          perfil === 'COMUM'
            ? Number(pesoAtual)
            : null,
          perfil === 'ADMIN'
            ? cargo
            : null,
          perfil,
        ]
      );

      Alert.alert(
        'Sucesso',
        'Usuário cadastrado com sucesso!'
      );

      navigation.navigate('SignIn');

    } catch (error) {

      console.log(
        'ERRO CADASTRO:',
        error
      );

      Alert.alert(
        'Erro',
        'Não foi possível realizar o cadastro.'
      );
    }
  };

  const goBack = () => {
    navigation.goBack();
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000000',
    },

    scrollContent: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: spacing.lg,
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

    sectionTitle: {
      color: '#FFFFFF',
      fontSize:
        typography.fontSize.lg,
      fontWeight: '700',
      marginBottom: spacing.md,
      marginTop: spacing.md,
    },

    profileContainer: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
    },

    profileButton: {
      flex: 1,
      paddingVertical:
        spacing.md,
      borderRadius:
        borderRadius.lg,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },

    leftButton: {
      marginRight: spacing.sm,
    },

    rightButton: {
      marginLeft: spacing.sm,
    },

    profileButtonActive: {
      backgroundColor: '#00B4A6',
      borderColor: '#00B4A6',
    },

    profileButtonInactive: {
      backgroundColor: '#1A1A1A',
      borderColor: '#333333',
    },

    profileText: {
      fontSize:
        typography.fontSize.sm,
      fontWeight: '600',
    },

    activeText: {
      color: '#000000',
    },

    inactiveText: {
      color: '#FFFFFF',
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
          Criar Conta
        </Text>

        <Text
          style={styles.subtitle}
        >
          Cadastre-se para começar
          sua jornada fitness.
        </Text>

        <View
          style={styles.formContainer}
        >

          <View
            style={styles.inputContainer}
          >

            <Text style={styles.label}>
              Tipo de conta
            </Text>

            <View
              style={
                styles.profileContainer
              }
            >

              <TouchableOpacity
                style={[
                  styles.profileButton,
                  styles.leftButton,
                  perfil === 'COMUM'
                    ? styles.profileButtonActive
                    : styles.profileButtonInactive,
                ]}
                onPress={() =>
                  setPerfil('COMUM')
                }
              >

                <Text
                  style={[
                    styles.profileText,
                    perfil === 'COMUM'
                      ? styles.activeText
                      : styles.inactiveText,
                  ]}
                >
                  Usuário
                </Text>

              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.profileButton,
                  styles.rightButton,
                  perfil === 'ADMIN'
                    ? styles.profileButtonActive
                    : styles.profileButtonInactive,
                ]}
                onPress={() =>
                  setPerfil('ADMIN')
                }
              >

                <Text
                  style={[
                    styles.profileText,
                    perfil === 'ADMIN'
                      ? styles.activeText
                      : styles.inactiveText,
                  ]}
                >
                  Administrador
                </Text>

              </TouchableOpacity>

            </View>

          </View>

          <Text
            style={styles.sectionTitle}
          >
            Dados pessoais
          </Text>

          <View
            style={styles.inputContainer}
          >

            <Text style={styles.label}>
              Nome
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Digite seu nome"
              placeholderTextColor="#666666"
              value={nome}
              onChangeText={setNome}
            />

          </View>

          <View
            style={styles.inputContainer}
          >

            <Text style={styles.label}>
              Data de nascimento
            </Text>

            <TextInput
              style={styles.input}
              placeholder="DD/MM/AAAA"
              placeholderTextColor="#666666"
              value={dataNascimento}
              onChangeText={
                setDataNascimento
              }
            />

          </View>

          {perfil === 'COMUM' && (
            <View
              style={
                styles.inputContainer
              }
            >

              <Text
                style={styles.label}
              >
                Peso atual
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Digite seu peso"
                placeholderTextColor="#666666"
                keyboardType="numeric"
                value={pesoAtual}
                onChangeText={
                  setPesoAtual
                }
              />

            </View>
          )}

          {perfil === 'ADMIN' && (
            <View
              style={
                styles.inputContainer
              }
            >

              <Text
                style={styles.label}
              >
                Cargo
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Digite seu cargo"
                placeholderTextColor="#666666"
                value={cargo}
                onChangeText={setCargo}
              />

            </View>
          )}

          <Text
            style={styles.sectionTitle}
          >
            Conta
          </Text>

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
            label="Cadastrar"
            onPress={realizarCadastro}
            style={{
              marginBottom:
                spacing.md,
            }}
          />

          <SecondaryButton
            label="Voltar"
            onPress={goBack}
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