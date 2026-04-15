import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { DashboardStack } from './DashboardStack';
import { PetsStack } from './PetsStack';
import { ActivityStack } from './ActivityStack';
import { HealthStack } from './HealthStack';
import { ProfileStack } from './ProfileStack';
import type { RootTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<RootTabParamList>();

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

const TAB_ICONS: Record<keyof RootTabParamList, { default: IoniconName; focused: IoniconName }> = {
  Dashboard: { default: 'home-outline',    focused: 'home' },
  Pets:      { default: 'paw-outline',     focused: 'paw' },
  Activity:  { default: 'fitness-outline', focused: 'fitness' },
  Health:    { default: 'heart-outline',   focused: 'heart' },
  Profile:   { default: 'person-outline',  focused: 'person' },
};

export function TabNavigator() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name as keyof RootTabParamList];
          const name = focused ? icons.focused : icons.default;
          return <Ionicons name={name} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.tabBarBorder,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          marginTop: 0,
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardStack}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="Pets"
        component={PetsStack}
        options={{ tabBarLabel: 'Pets' }}
      />
      <Tab.Screen
        name="Activity"
        component={ActivityStack}
        options={{ tabBarLabel: 'Activity' }}
      />
      <Tab.Screen
        name="Health"
        component={HealthStack}
        options={{ tabBarLabel: 'Health' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
}
