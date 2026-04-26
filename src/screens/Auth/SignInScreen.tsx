import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { DevNavBar } from '../../components';
import { darkTheme } from '../../config/colors';
import { spacing, typography } from '../../config/styles';

interface SignInScreenProps {
  navigation: any;
}

export function SignInScreen({ navigation }: SignInScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Home</Text>
        <Text style={styles.subtitle}>Tela inicial</Text>
      </View>

      <DevNavBar
        activeRoute="Home"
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
    paddingVertical: spacing.xl,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  title: {
    fontSize: typography.fontSize['2xl'],
    color: darkTheme.text,
    fontWeight: '700',
  },
  subtitle: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.base,
  },
});
