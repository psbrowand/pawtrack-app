import { create } from 'zustand';
import type { Activity } from '../../types/models';

interface ActivitiesState {
  /** All loaded activities, newest first. */
  activities: Activity[];
  /** Filter: show only activities for this pet ID (null = all pets). */
  filterPetId: string | null;
  isLoading: boolean;
  error: string | null;

  // ── Actions ────────────────────────────────────────────────────────────────

  setActivities: (activities: Activity[]) => void;
  /** Prepend a newly created activity to the list. */
  addActivity: (activity: Activity) => void;
  updateActivity: (id: string, updates: Partial<Omit<Activity, 'id' | 'createdAt'>>) => void;
  removeActivity: (id: string) => void;
  setFilterPetId: (petId: string | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState: Pick<ActivitiesState, 'activities' | 'filterPetId' | 'isLoading' | 'error'> = {
  activities: [],
  filterPetId: null,
  isLoading: false,
  error: null,
};

export const useActivitiesStore = create<ActivitiesState>((set) => ({
  ...initialState,

  setActivities: (activities) => set({ activities }),

  addActivity: (activity) =>
    set((state) => ({
      activities: [activity, ...state.activities],
    })),

  updateActivity: (id, updates) =>
    set((state) => ({
      activities: state.activities.map((a) =>
        a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a
      ),
    })),

  removeActivity: (id) =>
    set((state) => ({
      activities: state.activities.filter((a) => a.id !== id),
    })),

  setFilterPetId: (filterPetId) => set({ filterPetId }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  reset: () => set(initialState),
}));

// ── Selectors ────────────────────────────────────────────────────────────────

/** Activities filtered by the current `filterPetId`, if set. */
export const selectFilteredActivities = (state: ActivitiesState): Activity[] =>
  state.filterPetId
    ? state.activities.filter((a) => a.petId === state.filterPetId)
    : state.activities;

/** Activities logged today (UTC). */
export const selectTodayActivities = (state: ActivitiesState): Activity[] => {
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  return state.activities.filter((a) => a.startedAt.startsWith(today));
};
