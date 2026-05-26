import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import { WelcomeScreen } from '../screens/Welcome/Welcome';

import { TrainingPlanScreenAdmin } from '../screens/TrainingPlanAdmin/TrainingPlanScreenAdmin';

import { TrainingPlanScreenUser } from '../screens/TrainingPlanUser/TrainingPlanScreenUser';

import { WorkoutLogScreen } from '../screens/WorkoutLog/WorkoutLogScreen';

import { TrainingHistoryScreen } from '../screens/TrainingHistory/TrainingHistoryScreen';

import { HomeScreen } from '../screens/Home/HomeScreen';

import { ExerciseCatalogScreen } from '../screens/ExerciseCatalog/ExerciseCatalogScreen';
import { ExerciseTutorialScreen } from '../screens/ExerciseTutorial/ExerciseTutorialScreen';

import { SignUpScreen } from '../screens/Auth/SignUpScreen';

import { SignInScreen } from '../screens/Auth/SignInScreen';

import { AccountScreen } from '../screens/Account/AccountScreen';

import { useAuth } from '../context/AuthContext';

import ProgressScreen from '../screens/ProgressScreen';

// 1. IMPORTAÇÃO DA NOVA TELA DE LEMBRETES
import ReminderScreen from '../screens/ReminderScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Home: undefined;
  SignUp: undefined;
  SignIn: undefined;
  TrainingPlanUser: undefined;
  TrainingPlanAdmin: undefined;
  WorkoutLog: undefined;
  TrainingHistory: undefined;
  ExerciseCatalog: undefined;
  ExerciseTutorial: undefined;
  Account: undefined;
  Progress: undefined;
  // 2. REGISTRO DO TIPO DA NOVA ROTA (EXATAMENTE COMO NAVIGATION.NAVIGATE CHAMA)
  ReminderScreen: undefined;
};

const Stack =
  createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {

  const { user } = useAuth();

  return (
    <NavigationContainer>

        <Stack.Navigator
        initialRouteName="SignIn"
        screenOptions={{
          headerShown: false,
        }}
>
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />
        <Stack.Screen
          name="TrainingPlanUser"
          component={TrainingPlanScreenUser}
        />
        <Stack.Screen
          name="TrainingPlanAdmin"
          component={TrainingPlanScreenAdmin}
        />
        <Stack.Screen
          name="WorkoutLog"
          component={WorkoutLogScreen}
        />
         <Stack.Screen
          name="TrainingHistory"
          component={TrainingHistoryScreen}
        />
        <Stack.Screen
          name="ExerciseCatalog"
          component={ExerciseCatalogScreen}
        />
        <Stack.Screen
          name="ExerciseTutorial"
          component={ExerciseTutorialScreen}
        />
        <Stack.Screen
          name="SignIn"
          component={SignInScreen}
        />
        <Stack.Screen
          name="SignUp"
          component={SignUpScreen}
        />
        <Stack.Screen
          name="Account"
          component={AccountScreen}
        />

        <Stack.Screen
          name="Progress"
          component={ProgressScreen}
        />

        {/* 3. REGISTRO DA TELA DO COMPONENTE NATIVO DE ALARMES */}
        <Stack.Screen
          name="ReminderScreen"
          component={ReminderScreen}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}