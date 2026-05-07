import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { darkTheme } from '../../config/colors';

export default function SignUpScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tela de Cadastro (Em breve)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: darkTheme.background, justifyContent: 'center', alignItems: 'center' },
  text: { color: '#FFF', fontSize: 18 }
});