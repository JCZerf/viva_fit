import React from 'react';
import { Text, View, StyleSheet } from 'react-native';

interface InlineFeedbackProps {
  message: string;
}

export function InlineFeedback({ message }: InlineFeedbackProps) {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#1f5133',
    borderWidth: 1,
    borderColor: '#2ee68a',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  text: {
    color: '#d6ffe9',
    fontWeight: '600',
  },
});