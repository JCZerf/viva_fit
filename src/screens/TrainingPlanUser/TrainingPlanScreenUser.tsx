import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DevNavBar } from '../../components';
import { darkTheme } from '../../config/colors';
import { listAdminTrainingPlans, TrainingPlan } from '../../database/repositories/trainingPlanRepository';
import { PlanHistoryCardUser } from './components/PlanHistoryCardUser';
import { styles } from './styles';

interface TrainingPlanScreenUserProps {
  navigation: any;
}

export function TrainingPlanScreenUser({ navigation }: TrainingPlanScreenUserProps) {
  const [plans, setPlans] = useState<TrainingPlan[]>([]);
  const [loading, setLoading] = useState(true);

  // Recarrega os planos sempre que a tela recebe foco.
  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      listAdminTrainingPlans()
        .then(setPlans)
        .finally(() => setLoading(false));
    }, [])
  );

  const formatDate = (iso: string): string => {
    const date = new Date(iso);
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Meu Plano</Text>
        <Text style={styles.subtitle}>
          Planos criados pelo administrador. Toque para expandir e ver os exercícios.
        </Text>

        {loading && (
          <View style={{ paddingTop: 32, alignItems: 'center' }}>
            <ActivityIndicator size="large" color={darkTheme.primary} />
          </View>
        )}

        {!loading && plans.length === 0 && (
          <Text style={styles.subtitle}>Nenhum plano disponível no momento.</Text>
        )}

        {plans.map((plan) => (
          <PlanHistoryCardUser
            key={plan.id}
            title={plan.name}
            createdAt={formatDate(plan.created_at)}
            exercises={plan.items.map((item) => ({
              id: String(item.id ?? `${plan.id}-${item.order_index}`),
              name: item.exercise_name,
              load: `${item.sets}x${item.reps}`,
            }))}
          />
        ))}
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
