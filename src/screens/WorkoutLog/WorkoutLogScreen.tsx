import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DevNavBar, PrimaryButton, SecondaryButton } from '../../components';
import { darkTheme } from '../../config/colors';
import { createWorkoutLogStyles } from './styles';
import { InlineFeedback } from '../../components/InlineFeedback';


interface WorkoutLogScreenProps {
  navigation: any;
}

interface LoggedSet {
  id: string;
  exercise: string;
  load: string;
  reps: string;
}

const plannedExercises = ['Supino reto', 'Remada baixa', 'Desenvolvimento'];

export function WorkoutLogScreen({ navigation }: WorkoutLogScreenProps) {

 const styles = createWorkoutLogStyles;

  // Mock local da RF-004. Futuro: buscar exercício atual a partir do plano ativo.
  const [currentExercise, setCurrentExercise] = useState(plannedExercises[0]);
  const [load, setLoad] = useState('40');
  const [reps, setReps] = useState('10');
  const [loggedSets, setLoggedSets] = useState<LoggedSet[]>([
    { id: '1', exercise: 'Supino reto', load: '35', reps: '10' },
    { id: '2', exercise: 'Supino reto', load: '40', reps: '8' },
  ]);

  const sanitizeNumber = (value: string) => value.replace(/[^0-9]/g, '');

  const handleQuickLoad = (amount: number) => {
    const current = Number(load || 0);
    setLoad(String(Math.max(0, current + amount)));
  };

  const handleQuickReps = (amount: number) => {
    const current = Number(reps || 0);
    setReps(String(Math.max(0, current + amount)));
  };

  const handleRegisterSet = () => {
    if (!load || !reps) {
      Alert.alert('Campos obrigatórios', 'Informe carga e repetições para registrar.');
      return;
    }

    setLoggedSets((prev) => [
      {
        id: String(Date.now()),
        exercise: currentExercise,
        load,
        reps,
      },
      ...prev,
    ]);

    Alert.alert('Série registrada', 'Carga e repetições salvas no mock visual.');
  };

  // Feedback temporário para ações do usuário. Futuro: implementar sistema de notificações ou toasts.
  const [feedback, setFeedback] = useState<string | null>(null);

  // Exibe uma mensagem de feedback por alguns segundos.
  const showFeedback = (message: string) => {
    setFeedback(message);
    setTimeout(() => setFeedback(null), 2500);
  };

  // Finaliza o treino atual. Futuro: implementar salvamento no histórico.
  const handleFinishWorkout = () => {

    if (loggedSets.length === 0) {

      return showFeedback('Registre ao menos uma série antes de finalizar.');
      
    }
  
    setLoggedSets([]); // Temporariamente salvando os treinos em um array local.
    showFeedback('Treino concluído e salvo no histórico!');
    console.log(loggedSets);
  };

  // Navega para a tela de histórico de treinos.
  const handleGoToTrainingHistory = () => {
    navigation.navigate('TrainingHistory');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}> 

        {feedback && <InlineFeedback message={feedback} />}

        <View style={styles.header}>
          <Text style={styles.kicker}>Registro rápido</Text>
          <Text style={styles.title}>Treino em execução</Text>
          <Text style={styles.subtitle}>
            Registre carga e repetições da série atual em poucos segundos.
          </Text>
        </View>

        <View style={styles.currentCard}>
          <Text style={styles.cardLabel}>Exercício atual</Text>
          <Text style={styles.currentExercise}>{currentExercise}</Text>

          <View style={styles.exerciseTabs}>
            {plannedExercises.map((exercise) => (
              <TouchableOpacity
                key={exercise}
                onPress={() => setCurrentExercise(exercise)}
                style={[
                  styles.exerciseTab,
                  currentExercise === exercise ? styles.exerciseTabActive : undefined,
                ]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.exerciseTabText,
                    currentExercise === exercise
                      ? styles.exerciseTabTextActive
                      : undefined,
                  ]}
                >
                  {exercise}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.quickForm}>
          <View style={styles.metricCard}>
            <Text style={styles.label}>Carga (kg)</Text>
            <TextInput
              value={load}
              onChangeText={(value) => setLoad(sanitizeNumber(value))}
              keyboardType="numeric"
              placeholder="40"
              placeholderTextColor={darkTheme.placeholder}
              style={styles.metricInput}
            />

            <View style={styles.quickButtons}>
              <TouchableOpacity
                style={styles.quickButton}
                onPress={() => handleQuickLoad(-5)}
                activeOpacity={0.8}
              >
                <Text style={styles.quickButtonText}>-5</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.quickButton}
                onPress={() => handleQuickLoad(5)}
                activeOpacity={0.8}
              >
                <Text style={styles.quickButtonText}>+5</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.label}>Repetições</Text>
            <TextInput
              value={reps}
              onChangeText={(value) => setReps(sanitizeNumber(value))}
              keyboardType="numeric"
              placeholder="10"
              placeholderTextColor={darkTheme.placeholder}
              style={styles.metricInput}
            />

            <View style={styles.quickButtons}>
              <TouchableOpacity
                style={styles.quickButton}
                onPress={() => handleQuickReps(-1)}
                activeOpacity={0.8}
              >
                <Text style={styles.quickButtonText}>-1</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.quickButton}
                onPress={() => handleQuickReps(1)}
                activeOpacity={0.8}
              >
                <Text style={styles.quickButtonText}>+1</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <PrimaryButton label="Registrar série" onPress={handleRegisterSet} />
        {/*<SecondaryButton label="Próximo exercício" onPress={() => setCurrentExercise(plannedExercises[1])} />*/}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Séries registradas</Text>
            <Text style={styles.sectionCounter}>{loggedSets.length} hoje</Text>
            
          </View>

          {loggedSets.map((set, index) => (
            <View key={set.id} style={styles.loggedSetCard}>
              <View style={styles.loggedSetNumber}>
                <Text style={styles.loggedSetNumberText}>{loggedSets.length - index}</Text>
              </View>
             

              <View style={styles.loggedSetInfo}>
                <Text style={styles.loggedSetTitle}>{set.exercise}</Text>
                <Text style={styles.loggedSetMeta}>
                  {set.load} kg · {set.reps} repetições
                </Text>
              </View>
               
            </View>
          ))}
          <PrimaryButton label="Finalizar Treino" onPress={handleFinishWorkout} />
          <SecondaryButton label="Historico de Treinos" onPress={handleGoToTrainingHistory} />
          
        </View>
      </ScrollView>

      <DevNavBar
        activeRoute="WorkoutLog"
        onGoHome={() => navigation.navigate('Home')}
        onGoTrainingPlan={() => navigation.navigate('TrainingPlan')}
        onGoWorkoutLog={() => navigation.navigate('WorkoutLog')}
      />
    </SafeAreaView>
  );
}

{/*Navegação com SafeAreaView para garantir que as 
  telas respeitem a area do topo do dispositivo.*/}
