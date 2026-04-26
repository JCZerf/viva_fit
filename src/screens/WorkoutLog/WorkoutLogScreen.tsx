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

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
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
        <SecondaryButton label="Próximo exercício" onPress={() => setCurrentExercise(plannedExercises[1])} />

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
    color: darkTheme.text,
    fontSize: typography.fontSize['3xl'],
    fontWeight: '700',
  },
  subtitle: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.base,
    lineHeight: 22,
  },
  currentCard: {
    backgroundColor: darkTheme.surface,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    gap: spacing.md,
  },
  cardLabel: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
  currentExercise: {
    color: darkTheme.secondary,
    fontSize: typography.fontSize['2xl'],
    fontWeight: '700',
  },
  exerciseTabs: {
    gap: spacing.sm,
  },
  exerciseTab: {
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: darkTheme.surfaceVariant,
  },
  exerciseTabActive: {
    borderColor: darkTheme.primary,
    backgroundColor: darkTheme.primary,
  },
  exerciseTabText: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
  },
  exerciseTabTextActive: {
    color: darkTheme.textInverse,
  },
  quickForm: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  metricCard: {
    flex: 1,
    backgroundColor: darkTheme.surface,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },
  label: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
  metricInput: {
    color: darkTheme.text,
    fontSize: typography.fontSize['3xl'],
    fontWeight: '700',
    borderBottomWidth: 1,
    borderBottomColor: darkTheme.border,
    paddingVertical: spacing.xs,
  },
  quickButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  quickButton: {
    flex: 1,
    backgroundColor: darkTheme.surfaceVariant,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  quickButtonText: {
    color: darkTheme.text,
    fontSize: typography.fontSize.base,
    fontWeight: '700',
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
  loggedSetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: darkTheme.surface,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  loggedSetNumber: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    backgroundColor: darkTheme.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loggedSetNumberText: {
    color: darkTheme.textInverse,
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
  },
  loggedSetInfo: {
    flex: 1,
  },
  loggedSetTitle: {
    color: darkTheme.text,
    fontSize: typography.fontSize.base,
    fontWeight: '700',
  },
  loggedSetMeta: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    marginTop: spacing.xs,
  },
});
