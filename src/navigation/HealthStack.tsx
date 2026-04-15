import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HealthOverview } from '../screens/Health/HealthOverview';
import type { HealthStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<HealthStackParamList>();

export function HealthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HealthOverview" component={HealthOverview} />
    </Stack.Navigator>
  );
}
