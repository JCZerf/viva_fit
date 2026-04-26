import { StyleSheet } from 'react-native';
import { spacing, typography } from '../../config/styles';
import { darkTheme } from '../../config/colors';

export const createWelcomeStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: darkTheme.background,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing['4xl'],
    },
    logoContainer: {
      marginBottom: spacing['2xl'],
      alignItems: 'center',
    },
    logoWrapper: {
      alignItems: 'center',
      marginBottom: spacing.md,
    },
    brandName: {
      fontSize: typography.fontSize['2xl'],
      fontWeight: '700',
      color: '#FFFFFF',
      marginTop: spacing.sm,
    },
    tagline: {
      fontSize: typography.fontSize.sm,
      color: darkTheme.primary,
      marginTop: spacing.xs,
      fontWeight: '500',
    },
    contentContainer: {
      alignItems: 'center',
      marginBottom: spacing['4xl'],
    },
    mainTitle: {
      fontSize: typography.fontSize['3xl'],
      fontWeight: '700',
      color: darkTheme.text,
      marginBottom: spacing.md,
      textAlign: 'center',
      letterSpacing: 0.5,
    },
    subtitle: {
      fontSize: typography.fontSize.base,
      color: darkTheme.textSecondary,
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: spacing['3xl'],
      paddingHorizontal: spacing.md,
    },
    buttonContainer: {
      width: '100%',
      gap: spacing.md,
    },
    primaryButtonStyle: {
      width: '100%',
    },
    secondaryButtonStyle: {
      width: '100%',
    },
    footerText: {
      fontSize: typography.fontSize.xs,
      color: darkTheme.textSecondary,
      textAlign: 'center',
      marginTop: spacing['2xl'],
    },
  });