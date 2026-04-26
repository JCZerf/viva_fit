import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { DevNavBar, PrimaryButton, SecondaryButton } from '../../components';
import { darkTheme } from '../../config/colors';
import { borderRadius, spacing, typography } from '../../config/styles';

interface TrainingPlanScreenProps {
  navigation: any;
}

interface ExerciseItem {
  id: string;
  name: string;
  sets: string;
  reps: string;
}

export function TrainingPlanScreen({ navigation }: TrainingPlanScreenProps) {
  // Mock local para validar a interface. Futuro: trocar por dados persistidos/API.
  const [planName, setPlanName] = useState('Treino A - Superiores');
  const [trainerName, setTrainerName] = useState('Prof. Ricardo Souza');
  const [exercises, setExercises] = useState<ExerciseItem[]>([
    { id: '1', name: 'Supino reto', sets: '4', reps: '10' },
    { id: '2', name: 'Remada baixa', sets: '3', reps: '12' },
    { id: '3', name: 'Desenvolvimento', sets: '3', reps: '10' },
  ]);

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

  const handleSave = () => {
    // TODO: integrar persistência real quando a regra de dados estiver definida.
    Alert.alert('Plano salvo', 'Seu plano de treino foi atualizado no mock visual.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.kicker}>Plano indicado pelo profissional</Text>
          <Text style={styles.title}>Plano de Treino</Text>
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
        onGoTrainingPlan={() => navigation.navigate('TrainingPlan')}
        onGoWorkoutLog={() => navigation.navigate('WorkoutLog')}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkTheme.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.lg,
  },
  header: {
    gap: spacing.sm,
  },
  kicker: {
    color: darkTheme.primary,
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  title: {
    fontSize: typography.fontSize['3xl'],
    color: darkTheme.text,
    fontWeight: '700',
  },
  subtitle: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.base,
    lineHeight: 22,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  summaryItem: {
    flex: 1,
    backgroundColor: darkTheme.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: darkTheme.border,
    padding: spacing.md,
  },
  summaryValue: {
    color: darkTheme.secondary,
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
  },
  summaryLabel: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.xs,
    marginTop: spacing.xs,
  },
  section: {
    gap: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: darkTheme.text,
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
  },
  sectionCounter: {
    color: darkTheme.primary,
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
  },
  fieldGroup: {
    gap: spacing.xs,
  },
  label: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
  input: {
    backgroundColor: darkTheme.surface,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    color: darkTheme.text,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    fontSize: typography.fontSize.base,
  },
  exerciseCard: {
    backgroundColor: darkTheme.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: darkTheme.border,
    padding: spacing.md,
    gap: spacing.md,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  exerciseNumber: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    backgroundColor: darkTheme.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exerciseNumberText: {
    color: darkTheme.textInverse,
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
  },
  exerciseTitleArea: {
    flex: 1,
  },
  exerciseTitle: {
    color: darkTheme.text,
    fontSize: typography.fontSize.base,
    fontWeight: '700',
  },
  exerciseMeta: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    marginTop: spacing.xs,
  },
  removeButton: {
    backgroundColor: darkTheme.surfaceVariant,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: darkTheme.border,
  },
  removeButtonText: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.xs,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  half: {
    flex: 1,
    gap: spacing.xs,
  },
});
