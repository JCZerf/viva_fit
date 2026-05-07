import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DevNavBar } from '../../components';
import { styles } from './styles';
import { ExerciseDetailCard } from './components/ExerciseCatalogCard';
import { listExercisesWithMuscles, Exercise } from '../../database/repositories/exerciseRepository';
import { darkTheme } from '../../config/colors';

interface ExerciseCatalogScreenProps {
  navigation: any;
}

export function ExerciseCatalogScreen({ navigation }: ExerciseCatalogScreenProps) {
  // Lista de exercícios vinda do banco. Começa vazia.
  const [exercises, setExercises] = useState<Exercise[]>([]);
  // Controla o spinner enquanto carrega.
  const [loading, setLoading] = useState(true);

  // Carrega exercícios do banco quando a tela abre.
  useEffect(() => {
    listExercisesWithMuscles()
      .then(setExercises)
      .finally(() => setLoading(false));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Catálogo de Exercícios</Text>
        <Text style={styles.subtitle}>
          Toque no card para expandir e ver os detalhes do exercício.
        </Text>

        {/* Enquanto carrega, mostra spinner */}
        {loading && (
          <View style={{ paddingTop: 32, alignItems: 'center' }}>
            <ActivityIndicator size="large" color={darkTheme.primary} />
          </View>
        )}

        {/* Catálogo vazio após carregamento */}
        {!loading && exercises.length === 0 && (
          <Text style={styles.subtitle}>Nenhum exercício encontrado.</Text>
        )}

        {/* Lista de exercícios vindos do banco */}
        {exercises.map((exercise) => (
          <ExerciseDetailCard
            key={exercise.id}
            title={exercise.name}
            exercises={[
              {
                id: String(exercise.id),
                // Converte string[] para o formato { muscleGroup: string }[] que o card espera
                muscleGroup: exercise.muscleGroups.map((mg) => ({ muscleGroup: mg })),
                description: exercise.description,
              },
            ]}
          />
        ))}
      </ScrollView>

      <DevNavBar
        activeRoute="Home"
        onGoHome={() => navigation.navigate('Home')}
        onGoTrainingPlan={() => navigation.navigate('TrainingPlanUser')}
        onGoWorkoutLog={() => navigation.navigate('WorkoutLog')}
      />
    </SafeAreaView>
  );
}