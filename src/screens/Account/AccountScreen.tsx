import React, {
  useEffect,
  useState,
} from 'react';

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

interface AccountScreenProps {
  navigation: any;
}

const db = SQLite.openDatabaseSync(
  'vivafit.db'
);

export function AccountScreen({
  navigation,
}: AccountScreenProps) {

  const {
    user,
    signOut,
  } = useAuth();

  const [nome, setNome] =
    useState('');

  const [
    dataNascimento,
    setDataNascimento,
  ] = useState('');

  const [email, setEmail] =
    useState('');

  const [senha, setSenha] =
    useState('');

  const [perfil, setPerfil] =
    useState('');

  const [pesoAtual, setPesoAtual] =
    useState('');

  const [cargo, setCargo] =
    useState('');

  useEffect(() => {

    if (user) {
      carregarUsuario();
    }

  }, [user]);

  const carregarUsuario = () => {

    try {

      if (!user) {
        return;
      }

      const usuario: any =
        db.getFirstSync(
          `
            SELECT *
            FROM users
            WHERE id = ?
          `,
          [user.id]
        );

      if (usuario) {

        setNome(
          usuario.nome || ''
        );

        setDataNascimento(
          usuario.data_nasc || ''
        );

        setEmail(
          usuario.email || ''
        );

        setSenha(
          usuario.senha || ''
        );

        setPerfil(
          usuario.perfil || ''
        );

        setPesoAtual(
          usuario.peso_atual
            ? String(
                usuario.peso_atual
              )
            : ''
        );

        setCargo(
          usuario.cargo || ''
        );
      }

    } catch (error) {

      console.log(
        'ERRO AO CARREGAR:',
        error
      );
    }
  };

  const salvarAlteracoes = () => {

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

    try {

      if (!user) {
        return;
      }

      db.runSync(
        `
          UPDATE users
          SET
            nome = ?,
            email = ?,
            senha = ?,
            data_nasc = ?,
            peso_atual = ?,
            cargo = ?
          WHERE id = ?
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
          user.id,
        ]
      );

      Alert.alert(
        'Sucesso',
        'Dados atualizados com sucesso!'
      );

    } catch (error) {

      console.log(
        'ERRO AO SALVAR:',
        error
      );

      Alert.alert(
        'Erro',
        'Não foi possível salvar.'
      );
    }
  };

  const realizarLogout = () => {

    signOut();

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
          Minha Conta
        </Text>

        <Text
          style={styles.subtitle}
        >
          Atualize seus dados
          cadastrais.
        </Text>

        <View
          style={styles.inputContainer}
        >

          <Text style={styles.label}>
            Nome
          </Text>

          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            placeholder="Digite seu nome"
            placeholderTextColor="#666666"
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
            value={dataNascimento}
            onChangeText={
              setDataNascimento
            }
            placeholder="DD/MM/AAAA"
            placeholderTextColor="#666666"
          />

        </View>

        {perfil === 'COMUM' && (
          <View
            style={
              styles.inputContainer
            }
          >

            <Text style={styles.label}>
              Peso atual
            </Text>

            <TextInput
              style={styles.input}
              value={pesoAtual}
              onChangeText={
                setPesoAtual
              }
              placeholder="Digite seu peso"
              placeholderTextColor="#666666"
              keyboardType="numeric"
            />

          </View>
        )}

        {perfil === 'ADMIN' && (
          <View
            style={
              styles.inputContainer
            }
          >

            <Text style={styles.label}>
              Cargo
            </Text>

            <TextInput
              style={styles.input}
              value={cargo}
              onChangeText={setCargo}
              placeholder="Digite seu cargo"
              placeholderTextColor="#666666"
            />

          </View>
        )}

        <View
          style={styles.inputContainer}
        >

          <Text style={styles.label}>
            Email
          </Text>

          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Digite seu email"
            placeholderTextColor="#666666"
            autoCapitalize="none"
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
            value={senha}
            onChangeText={setSenha}
            placeholder="Digite sua senha"
            placeholderTextColor="#666666"
            secureTextEntry
          />

        </View>

        <View
          style={styles.buttonContainer}
        >

          <PrimaryButton
            label="Salvar Alterações"
            onPress={
              salvarAlteracoes
            }
            style={{
              marginBottom:
                spacing.md,
            }}
          />

          <SecondaryButton
            label="Sair da Conta"
            onPress={realizarLogout}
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