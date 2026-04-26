import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { darkTheme } from '../config/colors';
import { borderRadius, spacing, typography } from '../config/styles';

type NavRoute = 'Home' | 'TrainingPlan' | 'WorkoutLog';

interface DevNavBarProps {
  activeRoute: NavRoute;
  onGoHome: () => void;
  onGoTrainingPlan: () => void;
  onGoWorkoutLog: () => void;
}

interface NavItem {
  route: NavRoute;
  label: string;
  icon: string;
  onPress: () => void;
}

export function DevNavBar({
  activeRoute,
  onGoHome,
  onGoTrainingPlan,
  onGoWorkoutLog,
}: DevNavBarProps) {
  const items: NavItem[] = [
    { route: 'Home', label: 'Início', icon: '⌂', onPress: onGoHome },
    { route: 'TrainingPlan', label: 'Plano', icon: '▤', onPress: onGoTrainingPlan },
    { route: 'WorkoutLog', label: 'Registro', icon: '＋', onPress: onGoWorkoutLog },
  ];

  return (
    <View style={styles.container}>
      {items.map((item) => {
        const isActive = activeRoute === item.route;

        return (
          <TouchableOpacity
            key={item.route}
            style={styles.navItem}
            onPress={item.onPress}
            activeOpacity={0.75}
          >
            <View style={[styles.iconWrap, isActive ? styles.iconWrapActive : undefined]}>
              <Text style={[styles.icon, isActive ? styles.iconActive : undefined]}>
                {item.icon}
              </Text>
            </View>

            <Text style={[styles.label, isActive ? styles.labelActive : undefined]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    minHeight: 68,
    backgroundColor: darkTheme.surface,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: darkTheme.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  iconWrap: {
    width: 34,
    height: 28,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: darkTheme.primary,
  },
  icon: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
  },
  iconActive: {
    color: darkTheme.textInverse,
  },
  label: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.xs,
    fontWeight: '600',
  },
  labelActive: {
    color: darkTheme.primary,
  },
});
