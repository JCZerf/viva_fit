import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/ThemeContext';

// Criamos uma interface para receber a lista de lembretes atualizada
interface ReminderScreenProps {
  remindersList?: any[];
}

export default function ReminderScreen({ remindersList = [] }: ReminderScreenProps) {
  const navigation = useNavigation<any>();
  const { theme, isDarkMode } = useTheme();
  const styles = createStyles(theme, isDarkMode);

  // Filtra quantos lembretes estão com o Switch ativado no sistema
  const activeRemindersCount = remindersList.filter(r => r.isActive).length;

  // Define a mensagem dinâmica baseada na quantidade
  let statusMessage = "Nenhum lembrete ativo, configure.";
  if (activeRemindersCount > 0) {
    const formattedCount = activeRemindersCount.toString().padStart(2, '0');
    statusMessage = activeRemindersCount === 1 
      ? `${formattedCount}, Lembrete ativo.` 
      : `${formattedCount}, Lembretes ativos.`;
  }

  return (
    <View style={styles.centeredContainer}>
      <View style={styles.largeInputCard}>
        <Image 
          source={require('../../../assets/balanca_icon.png')} 
          style={styles.balancaIcon} 
          resizeMode="contain"
        />
        <Text style={styles.inputCardTitle}>Lembrete de Peso</Text>
        
        {/* TEXTO DINÂMICO QUE ENTRA NO LUGAR DO TEXTO FIXO DA IMAGEM image_6b84bf.png */}
        <Text style={styles.inputLabel}>{statusMessage}</Text>
        
        <TouchableOpacity 
          style={styles.saveButton} 
          onPress={() => navigation.navigate('ReminderManagement')}
        >
          <Text style={styles.saveButtonText}>CONFIGURAR</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function createStyles(theme: any, isDarkMode: boolean) {
  return StyleSheet.create({
    centeredContainer: { alignItems: 'center', marginBottom: 25, width: '100%' },
    largeInputCard: { 
      backgroundColor: theme.surface, 
      width: '90%', 
      borderRadius: 25, 
      padding: 25, 
      alignItems: 'center', 
      borderWidth: 1, 
      borderColor: theme.border,
      elevation: 4,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 10,
    },
    balancaIcon: { width: 90, height: 90, marginBottom: 15 },
    inputCardTitle: { color: theme.text, fontSize: 20, fontWeight: 'bold', marginBottom: 6 },
    inputLabel: { color: theme.textSecondary, fontSize: 14, marginBottom: 20, textAlign: 'center' },
    saveButton: { backgroundColor: theme.primary, width: '100%', padding: 16, borderRadius: 15, alignItems: 'center' },
    saveButtonText: { color: theme.textInverse, fontWeight: 'bold', fontSize: 16, letterSpacing: 0.5 },
  });
}