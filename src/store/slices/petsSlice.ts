import { create } from 'zustand';
import type { Pet, PetInput } from '../../types/models';
import * as repo from '../../services/petRepository';

interface PetsState {
  pets: Pet[];
  selectedPetId: string | null;
  isLoading: boolean;
  error: string | null;

  // ── Sync setters (used by useDatabase on boot) ─────────────────────────────
  setPets: (pets: Pet[]) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  setSelectedPetId: (id: string | null) => void;

  // ── DB-backed actions ──────────────────────────────────────────────────────
  /** Create a pet in SQLite and append to local state. */
  addPet: (input: PetInput) => Pet;
  /** Update a pet in SQLite and merge into local state. */
  updatePet: (id: string, updates: Partial<PetInput>) => Pet | null;
  /** Soft-delete: mark archived in SQLite and remove from local list. */
  archivePet: (id: string) => void;
  /** Hard delete from SQLite and remove from local list. */
  deletePet: (id: string) => void;
  /** Reload all active pets from SQLite. */
  reloadPets: () => void;

  reset: () => void;
}

const initialState: Pick<PetsState, 'pets' | 'selectedPetId' | 'isLoading' | 'error'> = {
  pets: [],
  selectedPetId: null,
  isLoading: false,
  error: null,
};

export const usePetsStore = create<PetsState>((set, get) => ({
  ...initialState,

  // ── Sync setters ──────────────────────────────────────────────────────────
  setPets: (pets) => set({ pets }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setSelectedPetId: (selectedPetId) => set({ selectedPetId }),

  // ── DB-backed actions ──────────────────────────────────────────────────────
  addPet: (input) => {
    const pet = repo.createPet(input);
    set((state) => ({ pets: [...state.pets, pet] }));
    return pet;
  },

  updatePet: (id, updates) => {
    const updated = repo.updatePet(id, updates);
    if (updated) {
      set((state) => ({
        pets: state.pets.map((p) => (p.id === id ? updated : p)),
      }));
    }
    return updated;
  },

  archivePet: (id) => {
    repo.archivePet(id);
    set((state) => ({
      pets: state.pets.filter((p) => p.id !== id),
      selectedPetId: state.selectedPetId === id ? null : state.selectedPetId,
    }));
  },

  deletePet: (id) => {
    repo.deletePet(id);
    set((state) => ({
      pets: state.pets.filter((p) => p.id !== id),
      selectedPetId: state.selectedPetId === id ? null : state.selectedPetId,
    }));
  },

  reloadPets: () => {
    set({ isLoading: true, error: null });
    try {
      const pets = repo.fetchActivePets();
      set({ pets, isLoading: false });
    } catch (err) {
      set({ error: String(err), isLoading: false });
    }
  },

  reset: () => set(initialState),
}));

// ── Selectors ────────────────────────────────────────────────────────────────

export const selectActivePets = (state: PetsState): Pet[] =>
  state.pets.filter((p) => !p.isArchived);

export const selectSelectedPet = (state: PetsState): Pet | null =>
  state.selectedPetId ? (state.pets.find((p) => p.id === state.selectedPetId) ?? null) : null;

export const selectPetById = (id: string) => (state: PetsState): Pet | undefined =>
  state.pets.find((p) => p.id === id);
