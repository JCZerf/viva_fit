import { StyleSheet,} from 'react-native';
import { darkTheme } from '../../config/colors';
import { borderRadius, spacing, typography } from '../../config/styles';


export const createWorkoutLogStyles = StyleSheet.create({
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
    paddingBottom: spacing.lg,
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
    color: darkTheme.text,
    fontSize: typography.fontSize['3xl'],
    fontWeight: '700',
  },
  subtitle: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.base,
    lineHeight: 22,
  },
  currentCard: {
    backgroundColor: darkTheme.surface,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    gap: spacing.md,
  },
  cardLabel: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
  currentExercise: {
    color: darkTheme.secondary,
    fontSize: typography.fontSize['2xl'],
    fontWeight: '700',
  },
  exerciseTabs: {
    gap: spacing.sm,
  },
  exerciseTab: {
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: darkTheme.surfaceVariant,
  },
  exerciseTabActive: {
    borderColor: darkTheme.primary,
    backgroundColor: darkTheme.primary,
  },
  exerciseTabText: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
  },
  exerciseTabTextActive: {
    color: darkTheme.textInverse,
  },
  quickForm: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  metricCard: {
    flex: 1,
    backgroundColor: darkTheme.surface,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },
  label: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
  metricInput: {
    color: darkTheme.text,
    fontSize: typography.fontSize['3xl'],
    fontWeight: '700',
    borderBottomWidth: 1,
    borderBottomColor: darkTheme.border,
    paddingVertical: spacing.xs,
  },
  quickButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  quickButton: {
    flex: 1,
    backgroundColor: darkTheme.surfaceVariant,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  quickButtonText: {
    color: darkTheme.text,
    fontSize: typography.fontSize.base,
    fontWeight: '700',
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
  loggedSetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: darkTheme.surface,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  loggedSetNumber: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    backgroundColor: darkTheme.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loggedSetNumberText: {
    color: darkTheme.textInverse,
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
  },
  loggedSetInfo: {
    flex: 1,
  },
  loggedSetTitle: {
    color: darkTheme.text,
    fontSize: typography.fontSize.base,
    fontWeight: '700',
  },
  loggedSetMeta: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    marginTop: spacing.xs,
  },
  noExerciseHint: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.base,
    fontStyle: 'italic',
  },
  emptyText: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    textAlign: 'center',
    paddingVertical: spacing.md,
  },
  restOptions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  restOptionBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    backgroundColor: darkTheme.surfaceVariant,
  },
  restOptionBtnActive: {
    borderColor: darkTheme.primary,
    backgroundColor: darkTheme.primary,
  },
  restOptionText: {
    color: darkTheme.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: '700',
  },
  restOptionTextActive: {
    color: darkTheme.textInverse,
  },
  restStartBtn: {
    backgroundColor: darkTheme.surfaceVariant,
    borderWidth: 1,
    borderColor: darkTheme.border,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  restStartBtnText: {
    color: darkTheme.text,
    fontSize: typography.fontSize.base,
    fontWeight: '700',
  },
});
