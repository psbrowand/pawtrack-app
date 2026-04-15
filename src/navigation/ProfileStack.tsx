import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProfileHome } from '../screens/Profile/ProfileHome';
import type { ProfileStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileHome" component={ProfileHome} />
    </Stack.Navigator>
  );
}
