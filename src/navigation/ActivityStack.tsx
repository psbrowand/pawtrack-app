import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityFeed } from '../screens/Activity/ActivityFeed';
import type { ActivityStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<ActivityStackParamList>();

export function ActivityStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ActivityFeed" component={ActivityFeed} />
    </Stack.Navigator>
  );
}
