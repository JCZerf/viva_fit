import {StyleSheet } from 'react-native';
import { darkTheme } from '../../config/colors';
import { spacing, typography } from '../../config/styles';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkTheme.background,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    justifyContent: 'space-between',
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    gap: spacing.md,
    paddingBottom: spacing['4xl'],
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