import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Alert, Dimensions, Image, TouchableOpacity, Modal, FlatList } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { darkTheme } from '../config/colors';
import DateTimePicker from '@react-native-community/datetimepicker'; 

// IMPORTAÇÃO DO COMPONENTE PADRÃO
import { DevNavBar } from '../components';

// IMPORTAÇÕES DO BANCO DE DADOS
import { getExerciseProgress, seedTestData, getAllExerciseNames } from '../database/repositories/workoutRepository';
import { saveWeight, getWeightHistory } from '../database/repositories/bodyWeightRepository';

export default function ProgressScreen() {
  const navigation = useNavigation<any>();
  
  const [weight, setWeight] = useState('');
  const [weightHistory, setWeightHistory] = useState<any[]>([]);
  const [exerciseList, setExerciseList] = useState<string[]>([]);
  const [selectedExercise, setSelectedExercise] = useState('');
  
  const [exerciseModalVisible, setExerciseModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  
  const [successModalVisible, setSuccessModalVisible] = useState(false);
  const [lastSavedWeight, setLastSavedWeight] = useState(0);

  const [selectedPoint, setSelectedPoint] = useState({ date: '', value: 0 });
  
  const [chartData, setChartData] = useState<{
    labels: string[],
    datasets: { data: number[], strokeWidth?: number, color?: () => string }[]
  }>({
    labels: ["-"],
    datasets: [{ data: [0] }]
  });

  useFocusEffect(
    useCallback(() => {
      const init = async () => {
        // await seedTestData(); 
        await loadExercises();
        await loadWeightData();
      };
      init();
    }, [])
  );

  useEffect(() => {
    if (selectedExercise) {
      loadChartData(selectedExercise);
    }
  }, [selectedExercise]);

  const loadExercises = async () => {
    try {
      const names = await getAllExerciseNames();
      setExerciseList(names);
      if (names.length > 0 && !selectedExercise) {
        setSelectedExercise(names[0]);
      }
    } catch (error) {
      console.error("Erro ao carregar lista de exercícios:", error);
    }
  };

  const loadWeightData = async () => {
    try {
      const history = await getWeightHistory();
      setWeightHistory(history);
    } catch (error) {
      console.error("Erro ao carregar histórico de peso:", error);
    }
  };

  const loadChartData = async (exerciseName: string) => {
    try {
      const progress = await getExerciseProgress(exerciseName);
      
      if (progress && progress.length > 0) {
        setChartData({
          labels: progress.map((p, index) => {
            return progress.length > 5 && index % 2 !== 0 ? "" : p.date;
          }), 
          datasets: [{ 
            data: progress.map(p => p.max_load),
            strokeWidth: 3,
            color: () => `#00FF7F`
          }]
        });
      } else {
        setChartData({
          labels: [" ", " ", " "],
          datasets: [{ data: [0, 0, 0] }]
        });
      }
    } catch (error) {
      console.error("Erro ao carregar dados do gráfico:", error);
    }
  };

  const saveBodyWeight = async () => {
    if (!weight) return Alert.alert("Erro", "Por favor, insira o valor do seu peso.");
    try {
      const weightValue = parseFloat(weight);
      await saveWeight(weightValue);
      setWeight('');
      await loadWeightData();
      
      setLastSavedWeight(weightValue);
      setSuccessModalVisible(true); 

    } catch (error) {
      Alert.alert("Erro", "Falha ao salvar no banco de dados.");
    }
  };

  return (
    <View style={styles.mainWrapper}>
      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Image source={require('../../assets/icon_3.png')} style={styles.logo} resizeMode="contain" />
        </View>
        
        <Text style={styles.screenTitle}>Ver progresso:</Text> 
        <Text style={styles.sectionHeaderTitle}>Progressão de Carga por Exercício:</Text>

        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>Selecione o Exercício:</Text>
          <TouchableOpacity 
            style={styles.customPickerButton} 
            onPress={() => setExerciseModalVisible(true)}
          >
            <Text style={styles.customPickerText}>{selectedExercise || "Selecionar..."}</Text>
            <Ionicons name="chevron-down" size={20} color="#00FF7F" />
          </TouchableOpacity>
        </View>

        <Modal visible={exerciseModalVisible} transparent animationType="fade">
          <TouchableOpacity 
            style={styles.modalOverlayTop} 
            activeOpacity={1}
            onPress={() => setExerciseModalVisible(false)}
          >
            <View style={styles.modalContent}>
              <FlatList
                data={exerciseList}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity 
                    style={styles.modalItem} 
                    onPress={() => {
                      setSelectedExercise(item);
                      setExerciseModalVisible(false);
                    }}
                  >
                    <Text style={styles.modalItemText}>{item}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          </TouchableOpacity>
        </Modal>

        <Modal visible={detailModalVisible} transparent animationType="fade">
          <View style={styles.modalOverlayCenter}>
            <View style={styles.detailModalCard}>
              <Text style={styles.detailModalTitle}>Detalhes do Registro</Text>
              <View style={styles.detailInfoRow}>
                <Text style={styles.detailLabel}>Exercício: </Text>
                <Text style={styles.detailValue}>{selectedExercise}</Text>
              </View>
              <View style={styles.detailInfoRow}>
                <Text style={styles.detailLabel}>Data: </Text>
                <Text style={styles.detailValue}>{selectedPoint.date}</Text>
              </View>
              <View style={styles.detailInfoRow}>
                <Text style={styles.detailLabel}>Carga: </Text>
                <Text style={styles.detailValue}>{selectedPoint.value} kg</Text>
              </View>
              <TouchableOpacity 
                style={styles.detailCloseButton}
                onPress={() => setDetailModalVisible(false)}
              >
                <Text style={styles.detailCloseButtonText}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        
        {/* Modal de Sucesso Padronizado */}
        <Modal visible={successModalVisible} transparent animationType="fade">
          <View style={styles.modalOverlayCenter}>
            <View style={[styles.detailModalCard, styles.successModalCard]}>
              <View style={styles.successIconContainer}>
                <Ionicons name="checkmark-circle" size={50} color="#00FF7F" />
              </View>
              <Text style={styles.detailModalTitle}>Sucesso!</Text>
              <Text style={styles.successMessage}>
                Seu peso corporal de <Text style={styles.successWeightHighlight}>{lastSavedWeight} kg</Text> foi registrado com sucesso.
              </Text>
              <TouchableOpacity 
                style={[styles.saveButton, styles.successConfirmButton]}
                onPress={() => setSuccessModalVisible(false)}
              >
                <Text style={styles.saveButtonText}>CONFIRMAR</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        
        <View style={styles.chartCard}>
          <LineChart
            data={chartData}
            width={Dimensions.get('window').width - 40} 
            height={220}
            chartConfig={{
              backgroundGradientFrom: '#1A1A1A', 
              backgroundGradientTo: '#1A1A1A',
              color: (opacity = 1) => `rgba(0, 255, 127, ${opacity})`, 
              labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              decimalPlaces: 1,
              propsForLabels: { fontSize: 10 },
              propsForDots: { r: "6", strokeWidth: "2", stroke: "#FFFFFF" } 
            }}
            bezier 
            style={styles.chart}
            withInnerLines={true}
            withOuterLines={true}
            withVerticalLabels={true}
            withHorizontalLabels={true}
            formatXLabel={(label) => label}
            onDataPointClick={({ value, index }) => {
              setSelectedPoint({ date: chartData.labels[index], value: value });
              setDetailModalVisible(true);
            }}
          />
        </View>

        {/* CONTAINER DOS CARDS DE PESO E LEMBRETE */}
        <View style={styles.centeredContainer}>
          
          {/* CARD NOVO: LEMBRETE DE PESO */}
          <View style={[styles.largeInputCard, { marginBottom: 20 }]}>
            <Image 
              source={require('../../assets/balanca_icon.png')} 
              style={styles.buttonIcon} 
              resizeMode="contain" 
            />
            <Text style={styles.inputCardTitle}>Lembrete de Peso</Text>
            <Text style={styles.inputLabel}>Configure seus alarmes e avisos</Text>
            <TouchableOpacity 
              style={styles.saveButton} 
              onPress={() => navigation.navigate('ReminderScreen')}
            >
              <Text style={styles.saveButtonText}>CONFIGURAR</Text>
            </TouchableOpacity>
          </View>

          {/* CARD ATUAL: REGISTRO DE PESO */}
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
              style={styles.saveButton} 
              onPress={saveBodyWeight}
            >
              <Text style={styles.saveButtonText}>SALVAR</Text>
            </TouchableOpacity>
          </View>
          
        </View>

        <Text style={styles.sectionTitle}>Histórico do Peso Corporal:</Text>
        <View style={styles.historyContainer}>
          {weightHistory.length > 0 ? (
            weightHistory.map((item) => (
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

      <View style={styles.navBarFloatingContainer}>
        <DevNavBar
          activeRoute="Home"
          onGoHome={() => navigation.navigate('Home')}
          onGoTrainingPlan={() => navigation.navigate('TrainingPlanUser')}
          onGoWorkoutLog={() => navigation.navigate('WorkoutLog')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainWrapper: { flex: 1, backgroundColor: darkTheme.background },
  container: { flex: 1, paddingHorizontal: 15, paddingTop: 50 },
  scrollContent: { paddingBottom: 150 },
  navBarFloatingContainer: { position: 'absolute', bottom: 20, left: 20, right: 20 },
  header: { flexDirection: 'row', justifyContent: 'center', marginBottom: 20 }, 
  logo: { width: 110, height: 45 },
  screenTitle: { color: '#FFF', fontSize: 26, fontWeight: 'bold', marginBottom: 20, textAlign: 'left', paddingLeft: 5 },
  sectionHeaderTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'left', paddingLeft: 5 },
  pickerContainer: { marginBottom: 20, paddingHorizontal: 5 },
  pickerLabel: { color: '#AAA', fontSize: 14, marginBottom: 8, marginLeft: 5 },
  customPickerButton: {
    backgroundColor: '#1A1A1A',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  customPickerText: { color: '#FFF', fontSize: 16 },
  modalOverlayTop: { flex: 1, backgroundColor: 'transparent', paddingTop: 280, alignItems: 'center' },
  modalOverlayCenter: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' },
  modalContent: {
    width: '90%',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    maxHeight: 250,
  },
  modalItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#333' },
  modalItemText: { color: '#FFF', fontSize: 16 },
  detailModalCard: {
    width: '85%',
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    padding: 25,
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'flex-start',
  },
  detailModalTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginBottom: 20, width: '100%', textAlign: 'center' },
  detailInfoRow: { flexDirection: 'row', marginBottom: 10 },
  detailLabel: { color: '#00FF7F', fontSize: 16, fontWeight: 'bold' },
  detailValue: { color: '#FFF', fontSize: 16 },
  detailCloseButton: { alignSelf: 'flex-end', marginTop: 10, padding: 10 },
  detailCloseButtonText: { color: '#00FF7F', fontSize: 16, fontWeight: 'bold' },
  successModalCard: { alignItems: 'center', paddingTop: 30 },
  successIconContainer: { marginBottom: 20 },
  successMessage: { color: '#FFF', fontSize: 16, textAlign: 'center', marginBottom: 30, lineHeight: 22, paddingHorizontal: 10 },
  successWeightHighlight: { color: '#00FF7F', fontWeight: 'bold' },
  successConfirmButton: { width: '80%', marginTop: 10 },
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15, paddingLeft: 5 },
  chartCard: { backgroundColor: '#1A1A1A', borderRadius: 16, padding: 10, alignItems: 'center', marginBottom: 40 },
  chart: { borderRadius: 16, paddingRight: 45, marginTop: 10 }, 
  centeredContainer: { alignItems: 'center', marginBottom: 40 },
  largeInputCard: { 
    backgroundColor: '#1A1A1A', width: '90%', borderRadius: 25, padding: 25, 
    alignItems: 'center', borderWidth: 1, borderColor: darkTheme.border
  },
  buttonIcon: {
    width: 65,
    height: 65,
    marginBottom: 10,
  },
  inputCardTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  inputLabel: { color: '#AAA', fontSize: 13, marginBottom: 15 },
  input: { 
    backgroundColor: '#FFF', width: '100%', height: 55, borderRadius: 12, color: '#000', 
    textAlign: 'center', fontSize: 24, fontWeight: 'bold', marginBottom: 20 
  },
  saveButton: { backgroundColor: '#00FF7F', width: '100%', padding: 18, borderRadius: 15, alignItems: 'center' },
  saveButtonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  historyContainer: { backgroundColor: '#1A1A1A', borderRadius: 15, padding: 20 },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#333' },
  historyText: { color: '#CCC', fontSize: 15 },
  historyValue: { color: '#00FF7F', fontWeight: 'bold', fontSize: 16 },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 10 },
});