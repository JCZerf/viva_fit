import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WelcomeScreen } from '../screens/Welcome';
import { SignInScreen } from '../screens/Auth/SignInScreen';
import { SignUpScreen } from '../screens/Auth/SignUpScreen';
import { TrainingPlanScreen } from '../screens/TrainingPlan/TrainingPlanScreen';
import { WorkoutLogScreen } from '../screens/WorkoutLog/WorkoutLogScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Home: undefined;
  SignUp: undefined;
  TrainingPlan: undefined;
  WorkoutLog: undefined;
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
          component={SignInScreen}
        />
        <Stack.Screen
          name="SignUp"
          component={SignUpScreen}
        />
        <Stack.Screen
          name="TrainingPlan"
          component={TrainingPlanScreen}
        />
        <Stack.Screen
          name="WorkoutLog"
          component={WorkoutLogScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
