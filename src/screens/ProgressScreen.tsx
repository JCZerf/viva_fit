import React, { useState, useEffect } from 'react';

import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, Dimensions, Image } from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { LineChart } from 'react-native-chart-kit';

import { Picker } from '@react-native-picker/picker';

import { Ionicons } from '@expo/vector-icons';

import { darkTheme } from '../config/colors';



export default function ProgressScreen() {

  const [weight, setWeight] = useState('');

  const [load, setLoad] = useState('');

  const [selectedExercise, setSelectedExercise] = useState('Supino Reto (com barra)');

  const [history, setHistory] = useState<any[]>([]);



  useEffect(() => { loadData(); }, []);



  const loadData = async () => {

    const saved = await AsyncStorage.getItem('@viva_fit_progress');

    if (saved) setHistory(JSON.parse(saved));

  };



  const saveData = async (type: 'weight' | 'load') => {

    const value = type === 'weight' ? weight : load;

    if (!value) return Alert.alert("Erro", "Por favor, insira um valor.");



    const newEntry = {

      id: Math.random().toString(),

      date: new Date().toLocaleDateString('pt-BR').substring(0, 5),

      value: parseFloat(value),

      exercise: type === 'weight' ? 'Peso Corporal' : selectedExercise,

      type: type 

    };



    const newHistory = [newEntry, ...history].slice(0, 50);

    await AsyncStorage.setItem('@viva_fit_progress', JSON.stringify(newHistory));

    setHistory(newHistory);

    type === 'weight' ? setWeight('') : setLoad('');

    Alert.alert("Sucesso", "Dados registrados!");

  };



  const getChartData = () => {

    const filtered = history

      .filter(h => h.exercise === selectedExercise)

      .slice(0, 6)

      .reverse();



    return {

      labels: filtered.length > 0 ? filtered.map(h => h.date) : ["-"],

      datasets: [{ data: filtered.length > 0 ? filtered.map(h => h.value) : [0] }]

    };

  };



  return (

    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>

      <View style={styles.header}>

        <Image source={require('../../assets/icon_3.png')} style={styles.logo} resizeMode="contain" />

        <TouchableOpacity><Ionicons name="menu" size={32} color="#00FF7F" /></TouchableOpacity>

      </View>



      <Text style={styles.mainTitle}>Ver progresso:</Text>



      <View style={styles.row}>

        <View style={styles.inputCard}>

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

          <TouchableOpacity style={styles.btnAction} onPress={() => saveData('weight')}>

            <Text style={styles.btnText}>SALVAR</Text>

          </TouchableOpacity>

        </View>



        <View style={styles.inputCard}>

          <Text style={styles.inputCardTitle}>Registro de Carga</Text>

          <Text style={styles.inputLabel}>Carga no Exercício</Text>

          <TextInput 

            style={styles.input} 

            keyboardType="numeric" 

            value={load} 

            onChangeText={setLoad} 

            placeholder="0.0" 

            placeholderTextColor="#666" 

          />

          <TouchableOpacity style={styles.btnAction} onPress={() => saveData('load')}>

            <Text style={styles.btnText}>REGISTRAR</Text>

          </TouchableOpacity>

        </View>

      </View>



      <View style={styles.pickerWrapper}>

        <Picker

          selectedValue={selectedExercise}

          onValueChange={(itemValue: string) => setSelectedExercise(itemValue)}

          style={styles.picker}

          dropdownIconColor="#00FF7F"

        >

          <Picker.Item label="Supino Reto (com barra)" value="Supino Reto (com barra)" />

          <Picker.Item label="Agachamento" value="Agachamento" />

          <Picker.Item label="Leg Press 45" value="Leg Press 45" />

          <Picker.Item label="Rosca Direta com Barra" value="Rosca Direta com Barra" />

        </Picker>

      </View>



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

          onDataPointClick={({ value, getColor }) =>

            Alert.alert("Detalhes", `Carga registrada: ${value} kg`)

          }

        />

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

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },

  logo: { width: 110, height: 45 },

  mainTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginBottom: 15 },

  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },

  inputCard: { backgroundColor: '#1E1E1E', width: '48%', borderRadius: 12, padding: 12, alignItems: 'center' },

  inputCardTitle: { color: '#FFF', fontSize: 12, fontWeight: 'bold', marginBottom: 4 },

  inputLabel: { color: '#AAA', fontSize: 10, marginBottom: 8 },

  input: { backgroundColor: '#FFF', width: '100%', height: 35, borderRadius: 6, color: '#000', textAlign: 'center', marginBottom: 10 },

  btnAction: { backgroundColor: '#00FF7F', width: '100%', padding: 10, borderRadius: 8, alignItems: 'center' },

  btnText: { color: '#000', fontWeight: 'bold', fontSize: 11 },

  pickerWrapper: { backgroundColor: '#1E1E1E', borderRadius: 12, marginBottom: 25, borderWidth: 1, borderColor: '#333', overflow: 'hidden' },

  picker: { color: '#FFF', height: 50 },

  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },

  chartCard: { backgroundColor: '#1E1E1E', borderRadius: 16, padding: 10, alignItems: 'center', marginBottom: 25 },

  chart: { borderRadius: 16 },

  historyContainer: { backgroundColor: '#1E1E1E', borderRadius: 12, padding: 15 },

  historyRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#333' },

  historyText: { color: '#CCC', fontSize: 13 },

  historyValue: { color: '#00FF7F', fontWeight: 'bold' },

  emptyText: { color: '#666', textAlign: 'center', marginTop: 10 }

});