import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WelcomeScreen } from '../screens/Welcome';
import { TrainingPlanScreen } from '../screens/TrainingPlan/TrainingPlanScreen';
import { WorkoutLogScreen } from '../screens/WorkoutLog/WorkoutLogScreen';
import { TrainingHistoryScreen } from '../screens/TrainingHistory/TrainingHistoryScreen';
import { HomeScreen } from '../screens/Home/HomeScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Home: undefined;
  TrainingPlan: undefined;
  WorkoutLog: undefined;
  TrainingHistory: undefined;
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
          name="TrainingPlan"
          component={TrainingPlanScreen}
        />
        <Stack.Screen
          name="WorkoutLog"
          component={WorkoutLogScreen}
        />
         <Stack.Screen
          name="TrainingHistory"
          component={TrainingHistoryScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
