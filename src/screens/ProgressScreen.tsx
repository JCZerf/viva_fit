import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Alert, Dimensions, Image, TouchableOpacity } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { darkTheme } from '../config/colors'; 

// IMPORTAÇÕES DO BANCO DE DADOS
import { getExerciseProgress, seedTestData } from '../database/repositories/workoutRepository';
import { saveWeight, getWeightHistory } from '../database/repositories/bodyWeightRepository';

export default function ProgressScreen() {
  const navigation = useNavigation<any>();
  const [weight, setWeight] = useState('');
  const [weightHistory, setWeightHistory] = useState<any[]>([]);
  const [chartData, setChartData] = useState<{
    labels: string[],
    datasets: { data: number[], strokeWidth?: number, color?: () => string }[]
  }>({
    labels: ["-"],
    datasets: [{ data: [0] }]
  });

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    // Mantém o seed para carregar os dados iniciais do gráfico de exercícios
    await seedTestData(); 
    
    try {
      // BUSCA O HISTÓRICO REAL DO SQLITE
      const history = await getWeightHistory();
      setWeightHistory(history);

      // Carrega o progresso do exercício para o gráfico
      const progress = await getExerciseProgress('Supino Inclinado (Halteres)');
      
      if (progress && progress.length > 0) {
        setChartData({
          labels: progress.map(p => p.date),
          datasets: [{ 
            data: progress.map(p => p.max_load),
            strokeWidth: 3,
            color: () => `#00FF7F`
          }]
        });
      } else {
        setChartData({
          labels: ["-", "-", "-"],
          datasets: [{ data: [0, 0, 0] }]
        });
      }
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    }
  };

  const saveBodyWeight = async () => {
    if (!weight) return Alert.alert("Erro", "Por favor, insira o valor do seu peso.");
    
    try {
      // SALVA NO SQLITE USANDO O NOVO REPOSITÓRIO
      await saveWeight(parseFloat(weight));
      
      setWeight('');
      await loadData(); // Atualiza a lista na tela automaticamente
      Alert.alert("Sucesso", "Peso registrado com sucesso no banco de dados!");
    } catch (error) {
      Alert.alert("Erro", "Falha ao salvar no banco de dados.");
    }
  };

  return (
    <View style={styles.mainWrapper}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image source={require('../../assets/icon_3.png')} style={styles.logo} resizeMode="contain" />
        </View>
        
        <Text style={styles.mainTitle}>Progresso de Carga</Text> 
        <Text style={styles.sectionTitle}>Supino Inclinado (Halteres)</Text>
        
        <View style={styles.chartCard}>
          <LineChart
            data={chartData}
            width={Dimensions.get('window').width - 40} 
            height={190}
            chartConfig={{
              backgroundGradientFrom: '#1A1A1A', 
              backgroundGradientTo: '#1A1A1A',
              color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`, 
              labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              decimalPlaces: 1,
              propsForDots: { r: "5", strokeWidth: "2", stroke: "#FFFFFF" } 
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
            <TouchableOpacity 
              style={{ backgroundColor: '#00FF7F', width: '100%', padding: 18, borderRadius: 15, alignItems: 'center' }} 
              onPress={saveBodyWeight}
            >
              <Text style={{ color: '#000', fontWeight: 'bold', fontSize: 18 }}>SALVAR</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Histórico de Pesos</Text>
        <View style={styles.historyContainer}>
          {weightHistory.length > 0 ? (
            weightHistory.map((item) => (
              // Id do SQLite como chave única.
              <View key={item.id?.toString()} style={styles.historyRow}>
                <Text style={styles.historyText}>{item.date}: Peso Corporal</Text>
                <Text style={styles.historyValue}>{item.value} kg</Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>Nenhum peso registrado ainda.</Text>
          )}
        </View>
      </ScrollView>

      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
          <Ionicons name="home-outline" size={24} color="#666" />
          <Text style={styles.navText}>Início</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('WorkoutLog')}>
          <Ionicons name="add-circle-outline" size={24} color="#666" />
          <Text style={styles.navText}>Registro</Text>
        </TouchableOpacity>

        <View style={styles.navItem}>
          <Ionicons name="stats-chart" size={24} color="#00FF7F" />
          <Text style={styles.activeNavText}>Progresso</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: { flex: 1, backgroundColor: darkTheme.background },
  container: { flex: 1, paddingHorizontal: 15, paddingTop: 50 },
  scrollContent: { paddingBottom: 130 },
  header: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 20 }, 
  logo: { width: 110, height: 45 },
  mainTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginBottom: 25, textAlign: 'center' },
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15, paddingLeft: 5 },
  chartCard: { backgroundColor: '#1A1A1A', borderRadius: 16, padding: 10, alignItems: 'center', marginBottom: 40 },
  chart: { borderRadius: 16, paddingRight: 35 }, 
  centeredContainer: { alignItems: 'center', marginBottom: 40 },
  largeInputCard: { 
    backgroundColor: '#1A1A1A', width: '85%', borderRadius: 25, padding: 25, 
    alignItems: 'center', borderWidth: 1, borderColor: darkTheme.border
  },
  inputCardTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  inputLabel: { color: '#AAA', fontSize: 13, marginBottom: 15 },
  input: { 
    backgroundColor: '#FFF', width: '100%', height: 50, borderRadius: 12, color: '#000', 
    textAlign: 'center', fontSize: 24, fontWeight: 'bold', marginBottom: 20 
  },
  historyContainer: { backgroundColor: '#1A1A1A', borderRadius: 15, padding: 20 },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#333' },
  historyText: { color: '#CCC', fontSize: 15 },
  historyValue: { color: '#00FF7F', fontWeight: 'bold', fontSize: 16 },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 10 },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    height: 75,
    borderRadius: 20, 
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
  },
  navItem: { alignItems: 'center', justifyContent: 'center' },
  navText: { color: '#666', fontSize: 10, marginTop: 4, fontWeight: '500' },
  activeNavText: { color: '#00FF7F', fontSize: 10, marginTop: 4, fontWeight: 'bold' },
});