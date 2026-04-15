/**
 * useDatabase — loads pets from SQLite into the Zustand store on mount.
 * Call once at app root after initDatabase() has run.
 */
import { useEffect } from 'react';
import { usePetsStore } from '../store';
import { fetchActivePets } from '../services/petRepository';

export function useDatabase() {
  const setPets = usePetsStore((s) => s.setPets);
  const setLoading = usePetsStore((s) => s.setLoading);
  const setError = usePetsStore((s) => s.setError);

  useEffect(() => {
    setLoading(true);
    try {
      const pets = fetchActivePets();
      setPets(pets);
    } catch (err) {
      console.error('[useDatabase] Failed to load pets:', err);
      setError(String(err));
    } finally {
      setLoading(false);
    }
  }, [setPets, setLoading, setError]);
}
