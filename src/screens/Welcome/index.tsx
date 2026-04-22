import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  useWindowDimensions,
} from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { Logo, PrimaryButton, SecondaryButton } from '../../components';
import { spacing, typography, borderRadius } from '../../config/styles';

interface WelcomeScreenProps {
  navigation: any;
}

export function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  const { theme } = useTheme();
  const { height } = useWindowDimensions();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000000',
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
      color: '#00B4A6',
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
      color: '#FFFFFF',
      marginBottom: spacing.md,
      textAlign: 'center',
      letterSpacing: 0.5,
    },
    subtitle: {
      fontSize: typography.fontSize.base,
      color: '#CCCCCC',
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
      color: '#666666',
      textAlign: 'center',
      marginTop: spacing['2xl'],
    },
  });

  const handleSignIn = () => {
    navigation.navigate('SignIn');
  };

  const handleSignUp = () => {
    navigation.navigate('SignUp');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo and Brand */}
        <View style={styles.logoContainer}>
          <View style={styles.logoWrapper}>
            <Logo size="large" />
            {/*<Text style={styles.brandName}>VivaFit</Text>*/}
            <Text style={styles.tagline}>Treine. Evolua. Supere-se.</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.contentContainer}>
          

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            Tudo o que você precisa para acompanhar sua jornada fitness em um
            só lugar
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <PrimaryButton
            label="Entrar"
            onPress={handleSignIn}
            style={styles.primaryButtonStyle}
          />
          <SecondaryButton
            label="Criar Conta"
            onPress={handleSignUp}
            style={styles.secondaryButtonStyle}
          />
        </View>

        {/* Footer */}
        <Text style={styles.footerText}>
          © 2026 VivaFit. Todos os direitos reservados.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
