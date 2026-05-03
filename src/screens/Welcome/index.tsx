import React from 'react';
import {
  View,
  Text,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Logo, PrimaryButton, SecondaryButton } from '../../components';
import { createWelcomeStyles } from './styles';
import { HomeScreen } from '../Home/HomeScreen';

interface WelcomeScreenProps {
  navigation: any;
}
export function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  const styles = createWelcomeStyles;

  const goToHomeScreen = () => {
    navigation.navigate('Home');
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
            <Text style={styles.tagline}>Treine. Evolua. Supere-se</Text>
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
            onPress={goToHomeScreen}
            style={styles.primaryButtonStyle}
          />
          <SecondaryButton
            label="Criar Conta"
            onPress={goToHomeScreen}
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

{/*Navegação com SafeAreaView para garantir que as 
  telas respeitem a area do topo do dispositivo.*/}
