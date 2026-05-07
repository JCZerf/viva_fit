import React, { useEffect, useState } from 'react';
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
import { createTrainingPlanStyles } from './styles';
import { saveTrainingPlan, loadLatestTrainingPlan } from '../../database/repositories/trainingPlanRepository';

interface TrainingPlanScreenProps {
  navigation: any;
}

interface ExerciseItem {
  id: string;
  name: string;
  sets: string;
  reps: string;
}

export function TrainingPlanScreenAdmin({ navigation }: TrainingPlanScreenProps) {

  const styles = createTrainingPlanStyles;

  const [planName, setPlanName] = useState('Treino A - Superiores');
  const [trainerName, setTrainerName] = useState('Prof. Ricardo Souza');
  const [exercises, setExercises] = useState<ExerciseItem[]>([
    
  ]);
  // Carrega o plano mais recente do banco quando a tela abre.
  // Se não houver nenhum salvo, mantém os valores padrão acima.
  useEffect(() => {
    loadLatestTrainingPlan().then((plan) => {
      if (!plan) return; // Nenhum plano salvo ainda — usa os padrões.

      setPlanName(plan.name);
      setTrainerName(plan.trainer_name);
      setExercises(
        plan.items.map((item) => ({
          id: String(item.id),
          name: item.exercise_name,
          sets: String(item.sets),
          reps: String(item.reps),
        }))
      );
    });
  }, []);

  const handleExerciseChange = (
    id: string,
    field: keyof Omit<ExerciseItem, 'id'>,
    value: string
  ) => {
    setExercises((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleAddExercise = () => {
    setExercises((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: '',
        sets: '',
        reps: '',
      },
    ]);
  };

  const handleRemoveExercise = (id: string) => {
    setExercises((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSave = async () => {
    if (!planName.trim()) {
      Alert.alert('Campo obrigatório', 'Informe o nome do plano antes de salvar.');
      return;
    }

    try {
      // Converte exercícios da tela para o formato do repositório.
      // order_index usa o índice para preservar a ordem de exibição.
      const items = exercises.map((exercise, index) => ({
        exercise_name: exercise.name,
        sets: Number(exercise.sets) || 0,
        reps: Number(exercise.reps) || 0,
        order_index: index,
      }));

      await saveTrainingPlan(planName, trainerName, items);
      Alert.alert('Plano salvo', 'Seu plano de treino foi salvo com sucesso!');
    } catch (error) {
      console.error('Erro ao salvar plano:', error);
      Alert.alert('Erro', 'Não foi possível salvar o plano. Tente novamente.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          {/*<Text style={styles.kicker}>Plano indicado pelo profissional</Text>*/}
          <Text style={styles.title}>Plano de Treino (Admin)</Text>
          <Text style={styles.subtitle}>
            Organize exercícios, séries e repetições em uma ficha simples para
            consultar durante o treino.
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{exercises.length}</Text>
            <Text style={styles.summaryLabel}>exercícios</Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>AB</Text>
            <Text style={styles.summaryLabel}>modelo</Text>
          </View>

          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>ativo</Text>
            <Text style={styles.summaryLabel}>status</Text>
          </View>
        </View>

        {/* Dados gerais do plano. Mantém o RF-003 ligado à orientação profissional. */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dados do plano</Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Nome do plano</Text>
            <TextInput
              value={planName}
              onChangeText={setPlanName}
              placeholder="Ex: Treino A - Peito e tríceps"
              placeholderTextColor={darkTheme.placeholder}
              style={styles.input}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Profissional responsável</Text>
            <TextInput
              value={trainerName}
              onChangeText={setTrainerName}
              placeholder="Nome do profissional de Educação Física"
              placeholderTextColor={darkTheme.placeholder}
              style={styles.input}
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Exercícios</Text>
            <Text style={styles.sectionCounter}>{exercises.length} cadastrados</Text>
          </View>

          {/* Cada card representa um exercício com os campos mínimos do RF-003. */}
          {exercises.map((exercise, index) => (
            <View key={exercise.id} style={styles.exerciseCard}>
              <View style={styles.exerciseHeader}>
                <View style={styles.exerciseNumber}>
                  <Text style={styles.exerciseNumberText}>{index + 1}</Text>
                </View>

                <View style={styles.exerciseTitleArea}>
                  <Text style={styles.exerciseTitle}>
                    {exercise.name || 'Novo exercício'}
                  </Text>
                  <Text style={styles.exerciseMeta}>
                    {exercise.sets || '0'} séries x {exercise.reps || '0'} repetições
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => handleRemoveExercise(exercise.id)}
                  style={styles.removeButton}
                  activeOpacity={0.8}
                >
                  <Text style={styles.removeButtonText}>Remover</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Exercício</Text>
                <TextInput
                  value={exercise.name}
                  onChangeText={(value) =>
                    handleExerciseChange(exercise.id, 'name', value)
                  }
                  placeholder="Ex: Leg press 45"
                  placeholderTextColor={darkTheme.placeholder}
                  style={styles.input}
                />
              </View>

              <View style={styles.row}>
                <View style={styles.half}>
                  <Text style={styles.label}>Séries</Text>
                  <TextInput
                    value={exercise.sets}
                    onChangeText={(value) =>
                      handleExerciseChange(
                        exercise.id,
                        'sets',
                        value.replace(/[^0-9]/g, '')
                      )
                    }
                    placeholder="4"
                    placeholderTextColor={darkTheme.placeholder}
                    keyboardType="numeric"
                    style={styles.input}
                  />
                </View>

                <View style={styles.half}>
                  <Text style={styles.label}>Repetições</Text>
                  <TextInput
                    value={exercise.reps}
                    onChangeText={(value) =>
                      handleExerciseChange(
                        exercise.id,
                        'reps',
                        value.replace(/[^0-9]/g, '')
                      )
                    }
                    placeholder="10"
                    placeholderTextColor={darkTheme.placeholder}
                    keyboardType="numeric"
                    style={styles.input}
                  />
                </View>
              </View>
            </View>
          ))}

          <SecondaryButton label="Adicionar exercício" onPress={handleAddExercise} />
        </View>

        <PrimaryButton label="Salvar plano" onPress={handleSave} />
      </ScrollView>

      <DevNavBar
        activeRoute="TrainingPlan"
        onGoHome={() => navigation.navigate('Home')}
        onGoTrainingPlan={() => navigation.navigate('TrainingPlanUser')}
        onGoWorkoutLog={() => navigation.navigate('WorkoutLog')}
      />
    </SafeAreaView>
  );
}

{/*Navegação com SafeAreaView para garantir que as 
  telas respeitem a area do topo do dispositivo.*/}
