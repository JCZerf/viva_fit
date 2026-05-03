import React from 'react';
import {
  ScrollView,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DevNavBar } from '../../components';
import { styles } from './styles';
import { ExerciseDetailCard } from './components/ExerciseCatalogCard';

interface ExerciseCatalogScreenProps {
  navigation: any;
}

export function ExerciseCatalogScreen({ navigation }: ExerciseCatalogScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Catálogo de Exercícios</Text>
        <Text style={styles.subtitle}>
          Toque no card para expandir e ver os detalhes do exercício.
        </Text>

        <ExerciseDetailCard
          title="Supino Reto"
          exercises={[
            { id: '1', muscleGroup: [{ muscleGroup: 'Peitoral médio' }, { muscleGroup: 'Peitoral inferior' }], description: 'Deitado em um banco, empurre a barra para cima ate estender os bracos e retorne de forma controlada.' },
            
          ]}
        />
        <ExerciseDetailCard
          title="Supino Inclinado"
          exercises={[
            { id: '1', muscleGroup: [{ muscleGroup: 'Peitoral superior' }], description: 'Deitado em um banco inclinado, empurre a barra para cima ate estender os bracos e retorne de forma controlada.' },
            
          ]}
        />
      </ScrollView>

      <DevNavBar
        activeRoute="Home"
        onGoHome={() => navigation.navigate('Home')}
        onGoTrainingPlan={() => navigation.navigate('TrainingPlan')}
        onGoWorkoutLog={() => navigation.navigate('WorkoutLog')}
      />
    </SafeAreaView>
  );
}