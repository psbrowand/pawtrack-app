import type { Pet, PetSpecies } from '../types/models';

/** Calculate age string from ISO date-of-birth. Returns "—" if no DOB. */
export function formatAge(dateOfBirth: string | null): string {
  if (!dateOfBirth) return '—';
  const dob = new Date(dateOfBirth);
  const now = new Date();
  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (now.getDate() < dob.getDate()) {
    months = Math.max(0, months - 1);
  }
  if (years < 1) {
    return months <= 1 ? '< 1 mo' : `${months} mo`;
  }
  if (years === 1 && months === 0) return '1 yr';
  if (months === 0) return `${years} yrs`;
  return `${years} yr ${months} mo`;
}

/** Format weight with unit. */
export function formatWeight(weightKg: number | null, unit: 'kg' | 'lbs' = 'kg'): string {
  if (weightKg == null) return '—';
  if (unit === 'lbs') {
    return `${(weightKg * 2.20462).toFixed(1)} lbs`;
  }
  return `${weightKg.toFixed(1)} kg`;
}

/** Convert lbs to kg. */
export function lbsToKg(lbs: number): number {
  return lbs / 2.20462;
}

/** Convert kg to lbs. */
export function kgToLbs(kg: number): number {
  return kg * 2.20462;
}

/** Species display label. */
export function speciesLabel(species: PetSpecies): string {
  return species.charAt(0).toUpperCase() + species.slice(1);
}

/** Species emoji for fallback avatars. */
export function speciesEmoji(species: PetSpecies): string {
  const map: Record<PetSpecies, string> = {
    dog: '🐕',
    cat: '🐈',
    bird: '🐦',
    rabbit: '🐇',
    hamster: '🐹',
    fish: '🐟',
    reptile: '🦎',
    other: '🐾',
  };
  return map[species] ?? '🐾';
}
