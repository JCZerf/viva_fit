import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DevNavBar } from '../../components';
import { styles } from './styles';


interface HomeScreenProps {
  navigation: any;
}

export function HomeScreen({ navigation }: HomeScreenProps) {

  const goTrainingPlan = () => {
    navigation.navigate('TrainingPlanUser');
  };

  const goWorkoutLog = () => {
    navigation.navigate('WorkoutLog');
  };

  const goExerciseCatalog = () => {
    navigation.navigate('ExerciseCatalog');
  };

  const goTrainingHistory = () => {
    navigation.navigate('TrainingHistory');
  };
<<<<<<< HEAD
  const goExerciseTutorial = () => {
    navigation.navigate('ExerciseTutorial');
=======

<<<<<<< HEAD
  const goAccount = () => {
    navigation.navigate('Account');
=======
  const goProgress = () => {
    navigation.navigate('Progress');
>>>>>>> verprogresso_dev
>>>>>>> origin/main
  };
  const quickActions = [
    {
      id: 'plan',
      title: 'Meu Plano',
      subtitle: 'Veja os planos criados pelo administrador.',
      onPress: goTrainingPlan,
    },
    {
      id: 'log',
      title: 'Registro de Treino',
      subtitle: 'Registre cargas e repeticoes rapidamente.',
      onPress: goWorkoutLog,
    },
    {
      id: 'catalog',
      title: 'Catalogo de Exercicios',
      subtitle: 'Consulte opcoes para montar variacoes.',
      onPress: goExerciseCatalog,
    },
    {
      id: 'logTraining',
      title: 'Historico de Treino',
      subtitle: 'Revise seus treinos anteriores.',
      onPress: goTrainingHistory,
    },
    {
<<<<<<< HEAD
      id: 'tutorial',
      title: 'Exercícios',
      subtitle: 'Aprenda a executar seus exercícios.',
      onPress: goExerciseTutorial,
=======
<<<<<<< HEAD
      id: 'account',
      title: 'Minha conta',
      subtitle: 'Gerencie seus dados',
      onPress: goAccount,
=======
      id: 'progress',
      title: 'Ver Progresso',
      subtitle: 'Acompanhe sua evolução de carga e peso.',
      onPress: goProgress,
>>>>>>> verprogresso_dev
>>>>>>> origin/main
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo, Jefferson</Text>
        <Text style={styles.subtitle}>Explore de forma rapida seus cards:</Text>

        <View style={styles.summaryRow}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.summaryItem}
              onPress={action.onPress}
              activeOpacity={0.85}
            >
              <Text style={styles.summaryValue}>{action.title}</Text>
              <Text style={styles.summaryLabel}>{action.subtitle}</Text>
            </TouchableOpacity>
          ))}

        </View>
      </View>

      <DevNavBar
        activeRoute="Home"
        onGoHome={() => navigation.navigate('Home')}
        onGoTrainingPlan={() => navigation.navigate('TrainingPlanUser')}
        onGoWorkoutLog={() => navigation.navigate('WorkoutLog')}
      />
    </SafeAreaView>
  );
}

{/*Navegação com SafeAreaView para garantir que as 
  telas respeitem a area do topo do dispositivo.*/}
