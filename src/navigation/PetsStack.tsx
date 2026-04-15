import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PetsList } from '../screens/Pets/PetsList';
import type { PetsStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<PetsStackParamList>();

export function PetsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PetsList" component={PetsList} />
    </Stack.Navigator>
  );
}
