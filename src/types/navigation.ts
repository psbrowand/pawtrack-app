/**
 * React Navigation type definitions for PawTrack.
 * Provides full type safety for route params across all navigators.
 */
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CompositeScreenProps } from '@react-navigation/native';

// ---------------------------------------------------------------------------
// Root tab navigator
// ---------------------------------------------------------------------------

export type RootTabParamList = {
  Dashboard: undefined;
  Pets: undefined;
  Activity: undefined;
  Health: undefined;
  Profile: undefined;
};

// ---------------------------------------------------------------------------
// Dashboard stack
// ---------------------------------------------------------------------------

export type DashboardStackParamList = {
  DashboardHome: undefined;
};

// ---------------------------------------------------------------------------
// Pets stack
// ---------------------------------------------------------------------------

export type PetsStackParamList = {
  PetsList: undefined;
  PetDetail: { petId: string };
  PetAdd: undefined;
  PetEdit: { petId: string };
};

// ---------------------------------------------------------------------------
// Activity stack
// ---------------------------------------------------------------------------

export type ActivityStackParamList = {
  ActivityFeed: undefined;
  ActivityDetail: { activityId: string };
  ActivityLog: { petId?: string };
};

// ---------------------------------------------------------------------------
// Health stack
// ---------------------------------------------------------------------------

export type HealthStackParamList = {
  HealthOverview: undefined;
  HealthRecordDetail: { recordId: string };
  HealthRecordAdd: { petId?: string; type?: string };
  Reminders: undefined;
};

// ---------------------------------------------------------------------------
// Profile stack
// ---------------------------------------------------------------------------

export type ProfileStackParamList = {
  ProfileHome: undefined;
  Settings: undefined;
  About: undefined;
};

// ---------------------------------------------------------------------------
// Composite screen prop helpers
// ---------------------------------------------------------------------------

export type DashboardScreenProps<T extends keyof DashboardStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<DashboardStackParamList, T>,
    BottomTabScreenProps<RootTabParamList>
  >;

export type PetsScreenProps<T extends keyof PetsStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<PetsStackParamList, T>,
    BottomTabScreenProps<RootTabParamList>
  >;

export type ActivityScreenProps<T extends keyof ActivityStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<ActivityStackParamList, T>,
    BottomTabScreenProps<RootTabParamList>
  >;

export type HealthScreenProps<T extends keyof HealthStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<HealthStackParamList, T>,
    BottomTabScreenProps<RootTabParamList>
  >;

export type ProfileScreenProps<T extends keyof ProfileStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<ProfileStackParamList, T>,
    BottomTabScreenProps<RootTabParamList>
  >;
