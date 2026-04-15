import { create } from 'zustand';
import type { Pet } from '../../types/models';

interface PetsState {
  /** Ordered list of all pets for the current user. */
  pets: Pet[];
  /** ID of the currently focused/selected pet (used in detail views). */
  selectedPetId: string | null;
  isLoading: boolean;
  error: string | null;

  // ── Actions ────────────────────────────────────────────────────────────────

  /** Replace the full pets list (after a DB read). */
  setPets: (pets: Pet[]) => void;
  /** Append a newly created pet. */
  addPet: (pet: Pet) => void;
  /** Merge partial updates into an existing pet. */
  updatePet: (id: string, updates: Partial<Omit<Pet, 'id' | 'createdAt'>>) => void;
  /** Remove a pet from the local store (call after DB delete). */
  removePet: (id: string) => void;
  /** Set / clear the selected pet. */
  setSelectedPetId: (id: string | null) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState: Pick<PetsState, 'pets' | 'selectedPetId' | 'isLoading' | 'error'> = {
  pets: [],
  selectedPetId: null,
  isLoading: false,
  error: null,
};

export const usePetsStore = create<PetsState>((set) => ({
  ...initialState,

  setPets: (pets) => set({ pets }),

  addPet: (pet) =>
    set((state) => ({
      pets: [...state.pets, pet],
    })),

  updatePet: (id, updates) =>
    set((state) => ({
      pets: state.pets.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
      ),
    })),

  removePet: (id) =>
    set((state) => ({
      pets: state.pets.filter((p) => p.id !== id),
      selectedPetId: state.selectedPetId === id ? null : state.selectedPetId,
    })),

  setSelectedPetId: (selectedPetId) => set({ selectedPetId }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  reset: () => set(initialState),
}));

// ── Selectors ────────────────────────────────────────────────────────────────

/** Returns only active (non-archived) pets. */
export const selectActivePets = (state: PetsState): Pet[] =>
  state.pets.filter((p) => !p.isArchived);

/** Returns the currently selected pet, or null. */
export const selectSelectedPet = (state: PetsState): Pet | null =>
  state.selectedPetId ? (state.pets.find((p) => p.id === state.selectedPetId) ?? null) : null;
