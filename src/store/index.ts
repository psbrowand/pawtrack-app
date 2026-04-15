/**
 * PawTrack Zustand store barrel.
 * Import individual stores and selectors from here throughout the app.
 *
 * Usage:
 *   import { usePetsStore, selectActivePets } from '@store';
 *   import { useActivitiesStore, selectTodayActivities } from '@store';
 */

export { usePetsStore, selectActivePets, selectSelectedPet } from './slices/petsSlice';
export {
  useActivitiesStore,
  selectFilteredActivities,
  selectTodayActivities,
} from './slices/activitiesSlice';
