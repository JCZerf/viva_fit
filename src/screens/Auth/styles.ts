import { StyleSheet } from 'react-native';
import { spacing, typography } from '../../config/styles';
import  { darkTheme } from '../../config/colors'; 

// Para chamar o "theme" podemos chamar como parametro na propria função "createAuthStyles"
export const createAuthStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: darkTheme.background,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
    },
    text: {
      fontSize: typography.fontSize.lg,
      color: darkTheme.text,
      marginBottom: spacing['2xl'],
    },
    button: {
      marginTop: spacing.lg,
      width: 200,
    },
  });