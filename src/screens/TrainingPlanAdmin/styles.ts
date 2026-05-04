import { StyleSheet,} from 'react-native';
import { darkTheme } from '../../config/colors';
import { borderRadius, spacing, typography } from '../../config/styles';

export const createTrainingPlanStyles = StyleSheet.create({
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
    paddingBottom: spacing['4xl'],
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
    fontSize: typography.fontSize['3xl'],
    color: darkTheme.text,
    fontWeight: '700',
  },
  subtitle: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.base,
    lineHeight: 22,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  summaryItem: {
    flex: 1,
    backgroundColor: darkTheme.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: darkTheme.border,
    padding: spacing.md,
  },
  summaryValue: {
    color: darkTheme.secondary,
    fontSize: typography.fontSize.lg,
    fontWeight: '700',
  },
  summaryLabel: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.xs,
    marginTop: spacing.xs,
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
  fieldGroup: {
    gap: spacing.xs,
  },
  label: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
  input: {
    backgroundColor: darkTheme.surface,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    color: darkTheme.text,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    fontSize: typography.fontSize.base,
  },
  exerciseCard: {
    backgroundColor: darkTheme.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: darkTheme.border,
    padding: spacing.md,
    gap: spacing.md,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  exerciseNumber: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    backgroundColor: darkTheme.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exerciseNumberText: {
    color: darkTheme.textInverse,
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
  },
  exerciseTitleArea: {
    flex: 1,
  },
  exerciseTitle: {
    color: darkTheme.text,
    fontSize: typography.fontSize.base,
    fontWeight: '700',
  },
  exerciseMeta: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    marginTop: spacing.xs,
  },
  removeButton: {
    backgroundColor: darkTheme.surfaceVariant,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: darkTheme.border,
  },
  removeButtonText: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.xs,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  half: {
    flex: 1,
    gap: spacing.xs,
  },
});
