import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../theme';
import { RootStackParamList } from './types';
// import Onboarding from '../screens/Onboarding';
import Navigation from '../screens/Navigation';
import MainTabs from './MainTabs';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.surfaceDark },
        animation: 'slide_from_right',
      }}
    >
       <Stack.Screen name="MainTabs" component={MainTabs} /> 
       <Stack.Screen name="Navigation" component={Navigation} />
    </Stack.Navigator>
  );
}
