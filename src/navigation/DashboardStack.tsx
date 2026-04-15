import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DashboardHome } from '../screens/Dashboard/DashboardHome';
import type { DashboardStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<DashboardStackParamList>();

export function DashboardStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DashboardHome" component={DashboardHome} />
    </Stack.Navigator>
  );
}
