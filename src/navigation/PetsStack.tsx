import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PetsList } from '../screens/Pets/PetsList';
import { PetDetail } from '../screens/Pets/PetDetail';
import { PetAdd } from '../screens/Pets/PetAdd';
import { PetEdit } from '../screens/Pets/PetEdit';
import type { PetsStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<PetsStackParamList>();

export function PetsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PetsList" component={PetsList} />
      <Stack.Screen name="PetDetail" component={PetDetail} />
      <Stack.Screen name="PetAdd" component={PetAdd} />
      <Stack.Screen name="PetEdit" component={PetEdit} />
    </Stack.Navigator>
  );
}
