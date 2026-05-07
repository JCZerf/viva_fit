import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, Dimensions, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LineChart } from 'react-native-chart-kit';
import { useFocusEffect } from '@react-navigation/native'; // Para atualizar ao entrar na tela
import { darkTheme } from '../config/colors';
import { listWorkoutHistory, WorkoutSession } from '../database/repositories/workoutRepository';

export default function ProgressScreen() {
  const [weight, setWeight] = useState('');
  const [weightHistory, setWeightHistory] = useState<any[]>([]);
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutSession[]>([]);

  // Carrega dados sempre que a tela ganha foco
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    // 1. Busca peso corporal do AsyncStorage (seu código)
    const savedWeight = await AsyncStorage.getItem('@viva_fit_progress');
    if (savedWeight) setWeightHistory(JSON.parse(savedWeight));

    // 2. Busca histórico de cargas do Banco de Dados (Código do Jefferson)
    const history = await listWorkoutHistory();
    setWorkoutHistory(history);
  };

  const saveBodyWeight = async () => {
    if (!weight) return Alert.alert("Erro", "Por favor, insira o valor do seu peso.");

    const newEntry = {
      id: Math.random().toString(),
      date: new Date().toLocaleDateString('pt-BR').substring(0, 5),
      value: parseFloat(weight),
      type: 'weight'
    };

    const newHistory = [newEntry, ...weightHistory].slice(0, 50);
    await AsyncStorage.setItem('@viva_fit_progress', JSON.stringify(newHistory));
    setWeightHistory(newHistory);
    setWeight('');
    Alert.alert("Sucesso", "Peso registrado com sucesso!");
  };

  // Função que "limpa" os dados do banco para o gráfico
  const getChartData = () => {
    // Pegamos as cargas do primeiro exercício que aparecer no histórico para exemplo
    // Em uma versão futura, você pode colocar um seletor de exercício aqui
    const allEntries = workoutHistory
      .flatMap(session => 
        session.entries.map(e => ({
          date: session.performed_at.substring(8, 10) + "/" + session.performed_at.substring(5, 7),
          load: e.load
        }))
      )
      .slice(0, 6) // Pega os últimos 6 registros
      .reverse();

    if (allEntries.length === 0) {
      return {
        labels: ["-", "-", "-"],
        datasets: [{ data: [0, 0, 0] }]
      };
    }

    return {
      labels: allEntries.map(e => e.date),
      datasets: [{ 
        data: allEntries.map(e => e.load || 0),
        strokeWidth: 2 
      }]
    };
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      
      <View style={styles.header}>
        <Image source={require('../../assets/icon_3.png')} style={styles.logo} resizeMode="contain" />
      </View>

      <Text style={styles.mainTitle}>Ver progresso:</Text>

      <Text style={styles.sectionTitle}>Progressão de Carga por Exercício:</Text>
      <View style={styles.chartCard}>
        <LineChart
          data={getChartData()}
          width={Dimensions.get('window').width - 50}
          height={180}
          chartConfig={{
            backgroundGradientFrom: '#1E1E1E',
            backgroundGradientTo: '#1E1E1E',
            color: (opacity = 1) => `rgba(0, 255, 127, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            decimalPlaces: 1,
            propsForDots: { r: "5", strokeWidth: "2", stroke: "#00FF7F" }
          }}
          bezier
          style={styles.chart}
        />
      </View>

      <View style={styles.centeredContainer}>
        <View style={styles.largeInputCard}>
          <Text style={styles.inputCardTitle}>Registro de Peso</Text>
          <Text style={styles.inputLabel}>Peso Corporal (kg)</Text>
          <TextInput 
            style={styles.input} 
            keyboardType="numeric" 
            value={weight} 
            onChangeText={setWeight} 
            placeholder="0.0" 
            placeholderTextColor="#666" 
          />
          <TouchableOpacity style={styles.btnActionLarge} onPress={saveBodyWeight}>
            <Text style={styles.btnTextLarge}>SALVAR</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Histórico do Peso Corporal:</Text>
      <View style={styles.historyContainer}>
        {weightHistory.length > 0 ? (
          weightHistory.map((item) => (
            <View key={item.id} style={styles.historyRow}>
              <Text style={styles.historyText}>{item.date}: Peso Corporal</Text>
              <Text style={styles.historyValue}>{item.value} kg</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>Nenhum peso registrado ainda.</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: darkTheme.background, paddingHorizontal: 20, paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', marginBottom: 20 },
  logo: { width: 110, height: 45 },
  mainTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginBottom: 25 },
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  chartCard: { backgroundColor: '#1E1E1E', borderRadius: 16, padding: 10, alignItems: 'center', marginBottom: 40 },
  chart: { borderRadius: 16 },
  centeredContainer: { alignItems: 'center', marginBottom: 40 },
  largeInputCard: { 
    backgroundColor: '#1E1E1E', 
    width: '80%', 
    borderRadius: 25, 
    padding: 25, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333'
  },
  inputCardTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  inputLabel: { color: '#AAA', fontSize: 13, marginBottom: 15 },
  input: { 
    backgroundColor: '#FFF', 
    width: '100%', 
    height: 50, 
    borderRadius: 12, 
    color: '#000', 
    textAlign: 'center', 
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20 
  },
  btnActionLarge: { backgroundColor: '#00FF7F', width: '100%', padding: 18, borderRadius: 15, alignItems: 'center' },
  btnTextLarge: { color: '#000', fontWeight: 'bold', fontSize: 18 },
  historyContainer: { backgroundColor: '#1E1E1E', borderRadius: 15, padding: 20 },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#333' },
  historyText: { color: '#CCC', fontSize: 15 },
  historyValue: { color: '#00FF7F', fontWeight: 'bold', fontSize: 16 },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 10 }
});