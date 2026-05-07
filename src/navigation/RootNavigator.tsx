import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Imports das suas telas e das do Jefferson
import { WelcomeScreen } from '../screens/Welcome/Welcome';
import { HomeScreen } from '../screens/Home/HomeScreen';
import { SignInScreen } from '../screens/Auth/SignInScreen';
import { SignUpScreen } from '../screens/Auth/SignUpScreen';
import ProgressScreen from '../screens/ProgressScreen';
import { TrainingPlanScreenAdmin } from '../screens/TrainingPlanAdmin/TrainingPlanScreenAdmin';
import { TrainingPlanScreenUser } from '../screens/TrainingPlanUser/TrainingPlanScreenUser';
import { WorkoutLogScreen } from '../screens/WorkoutLog/WorkoutLogScreen';
import { TrainingHistoryScreen } from '../screens/TrainingHistory/TrainingHistoryScreen';
import { ExerciseCatalogScreen } from '../screens/ExerciseCatalog/ExerciseCatalogScreen';

// Definição de todas as rotas do App
export type RootStackParamList = {
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  Home: undefined;
  Progress: undefined;
  TrainingPlanUser: undefined;
  TrainingPlanAdmin: undefined;
  WorkoutLog: undefined;
  TrainingHistory: undefined;
  ExerciseCatalog: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Progress" component={ProgressScreen} />
      <Stack.Screen name="TrainingPlanUser" component={TrainingPlanScreenUser} />
      <Stack.Screen name="TrainingPlanAdmin" component={TrainingPlanScreenAdmin} />
      <Stack.Screen name="WorkoutLog" component={WorkoutLogScreen} />
      <Stack.Screen name="TrainingHistory" component={TrainingHistoryScreen} />
      <Stack.Screen name="ExerciseCatalog" component={ExerciseCatalogScreen} />
    </Stack.Navigator>
  );
}