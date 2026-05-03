import React from 'react';
import {
  ScrollView,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DevNavBar } from '../../components';
import { styles } from './styles';
import { WorkoutHistoryCard } from './components/WorkoutHistoryCard';

interface TrainingHistoryScreenProps {
  navigation: any;
}

export function TrainingHistoryScreen({ navigation }: TrainingHistoryScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Historico de Treinos</Text>
        <Text style={styles.subtitle}>
          Toque no card para expandir e ver os detalhes do treino salvo.
        </Text>

        <WorkoutHistoryCard
          title="Treino A - Superiores"
          createdAt="02/05/2026"
          exercises={[
            { id: '1', name: 'Supino reto', load: '40 kg' },
            { id: '2', name: 'Supino inclinado', load: '35 kg' },
            { id: '3', name: 'Supino declinado', load: '30 kg' },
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

{/*Navegação com SafeAreaView para garantir que as 
  telas respeitem a area do topo do dispositivo.*/}
