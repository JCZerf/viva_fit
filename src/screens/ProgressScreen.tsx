import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, Dimensions, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LineChart } from 'react-native-chart-kit';
import { darkTheme } from '../config/colors';

export default function ProgressScreen() {
  const [weight, setWeight] = useState('');
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const saved = await AsyncStorage.getItem('@viva_fit_progress');
    if (saved) setHistory(JSON.parse(saved));
  };

  const saveData = async () => {
    if (!weight) return Alert.alert("Erro", "Por favor, insira o valor do seu peso.");

    const newEntry = {
      id: Math.random().toString(),
      date: new Date().toLocaleDateString('pt-BR').substring(0, 5),
      value: parseFloat(weight),
      type: 'weight'
    };

    const newHistory = [newEntry, ...history].slice(0, 50);
    await AsyncStorage.setItem('@viva_fit_progress', JSON.stringify(newHistory));
    setHistory(newHistory);
    setWeight('');
    Alert.alert("Sucesso", "Peso registrado com sucesso!");
  };

  const getChartData = () => {
    const filtered = history
      .filter(h => h.type === 'load') 
      .slice(0, 6)
      .reverse();

    return {
      labels: filtered.length > 0 ? filtered.map(h => h.date) : ["07/05", "07/05", "07/05"],
      datasets: [{ 
        data: filtered.length > 0 ? filtered.map(h => h.value) : [20, 24, 30] 
      }]
    };
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      
      <View style={styles.header}>
        <Image 
          source={require('../../assets/icon_3.png')} 
          style={styles.logo} 
          resizeMode="contain" 
        />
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
            propsForDots: { r: "6", strokeWidth: "2", stroke: "#00FF7F" }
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
          <TouchableOpacity style={styles.btnActionLarge} onPress={saveData}>
            <Text style={styles.btnTextLarge}>SALVAR</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Histórico do Peso Corporal:</Text>
      <View style={styles.historyContainer}>
        {history.filter(item => item.type === 'weight').length > 0 ? (
          history.filter(item => item.type === 'weight').map((item) => (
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
  header: { 
    flexDirection: 'row', 
    justifyContent: 'flex-start',
    alignItems: 'center', 
    marginBottom: 20 
  },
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
  btnActionLarge: { 
    backgroundColor: '#00FF7F', 
    width: '100%', 
    padding: 18, 
    borderRadius: 15, 
    alignItems: 'center' 
  },
  btnTextLarge: { color: '#000', fontWeight: 'bold', fontSize: 18 },
  historyContainer: { backgroundColor: '#1E1E1E', borderRadius: 15, padding: 20 },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#333' },
  historyText: { color: '#CCC', fontSize: 15 },
  historyValue: { color: '#00FF7F', fontWeight: 'bold', fontSize: 16 },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 10 }
});