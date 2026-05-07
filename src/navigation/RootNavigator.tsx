import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WelcomeScreen } from '../screens/Welcome';
import { SignInScreen } from '../screens/Auth/SignInScreen';
import { SignUpScreen } from '../screens/Auth/SignUpScreen';
import ProgressScreen from '../screens/ProgressScreen';

export type RootStackParamList = {
  Welcome: undefined;
  SignIn: undefined;
  SignUp: undefined;
  Progress: undefined;
import { WelcomeScreen } from '../screens/Welcome/Welcome';
import { TrainingPlanScreenAdmin } from '../screens/TrainingPlanAdmin/TrainingPlanScreenAdmin';
import { TrainingPlanScreenUser } from '../screens/TrainingPlanUser/TrainingPlanScreenUser';
import { WorkoutLogScreen } from '../screens/WorkoutLog/WorkoutLogScreen';
import { TrainingHistoryScreen } from '../screens/TrainingHistory/TrainingHistoryScreen';
import { HomeScreen } from '../screens/Home/HomeScreen';
import { ExerciseCatalogScreen } from '../screens/ExerciseCatalog/ExerciseCatalogScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Home: undefined;
  TrainingPlanUser: undefined;
  TrainingPlanAdmin: undefined;
  WorkoutLog: undefined;
  TrainingHistory: undefined;
  ExerciseCatalog: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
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
          name="Progress"
          component={ProgressScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}