import {StyleSheet } from 'react-native';
import { darkTheme } from '../../config/colors';
import { spacing, typography, borderRadius } from '../../config/styles';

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

// Estilos do modal de edição de exercícios
export const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: darkTheme.surface,
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    padding: spacing['2xl'],
    gap: spacing.sm,
  },
  title: {
    color: darkTheme.text,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  label: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    marginTop: spacing.sm,
  },
  hint: {
    color: darkTheme.placeholder,
    fontSize: typography.fontSize.xs,
    marginTop: -spacing.xs,
  },
  input: {
    backgroundColor: darkTheme.surfaceVariant,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    color: darkTheme.text,
    fontSize: typography.fontSize.base,
  },
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: darkTheme.surfaceVariant,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  cancelText: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
  },
});