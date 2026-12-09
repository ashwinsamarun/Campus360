import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_DURATIONS } from '../theme/motion';

import SplashScreen from '../screens/auth/SplashScreen';
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import AccountStatusScreen from '../screens/auth/AccountStatusScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  const { isInitialLaunch } = useApp();
  const reduceMotion = useReduceMotion();

  const fadeTransition = {
    gestureEnabled: false,
    animation: reduceMotion ? 'none' : 'fade',
    animationDuration: reduceMotion ? 0 : MOTION_DURATIONS.screen,
  };

  const secondaryOptions = {
    animation: reduceMotion ? 'none' : 'slide_from_right',
    animationDuration: reduceMotion ? 0 : MOTION_DURATIONS.screen,
    gestureEnabled: true,
    fullScreenGestureEnabled: true,
  };

  return (
    <Stack.Navigator
      initialRouteName={isInitialLaunch ? 'Splash' : 'Login'}
      screenOptions={{
        headerShown: false,
        animation: reduceMotion ? 'none' : 'fade',
        animationDuration: reduceMotion ? 0 : MOTION_DURATIONS.standard,
        contentStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} options={fadeTransition} />
      <Stack.Screen name="Login" component={LoginScreen} options={fadeTransition} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} options={secondaryOptions} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={secondaryOptions} />
      <Stack.Screen name="AccountStatus" component={AccountStatusScreen} options={secondaryOptions} />
    </Stack.Navigator>
  );
}
