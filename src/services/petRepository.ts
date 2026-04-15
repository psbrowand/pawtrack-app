/**
 * Pet CRUD operations backed by Drizzle ORM + expo-sqlite.
 */
import { eq } from 'drizzle-orm';
import { db } from '../db/database';
import { pets } from '../db/schema';
import type { Pet, PetInput } from '../types/models';
import { generateId, nowISO } from '../utils/id';

// ─── Mappers ──────────────────────────────────────────────────────────────────

function dbRowToPet(row: typeof pets.$inferSelect): Pet {
  return {
    id: row.id,
    name: row.name,
    species: row.species as Pet['species'],
    breed: row.breed,
    sex: row.sex as Pet['sex'],
    dateOfBirth: row.dateOfBirth,
    weightKg: row.weightKg,
    colorMarkings: row.colorMarkings,
    photoUri: row.photoUri,
    microchipId: row.microchipId,
    isArchived: row.isArchived,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

// ─── Queries ──────────────────────────────────────────────────────────────────

export function fetchAllPets(): Pet[] {
  const rows = db.select().from(pets).all();
  return rows.map(dbRowToPet);
}

export function fetchActivePets(): Pet[] {
  const rows = db.select().from(pets).where(eq(pets.isArchived, false)).all();
  return rows.map(dbRowToPet);
}

export function fetchPetById(id: string): Pet | null {
  const rows = db.select().from(pets).where(eq(pets.id, id)).all();
  return rows.length > 0 ? dbRowToPet(rows[0]) : null;
}

// ─── Mutations ────────────────────────────────────────────────────────────────

export function createPet(input: PetInput): Pet {
  const now = nowISO();
  const id = generateId();

  const row: typeof pets.$inferInsert = {
    id,
    name: input.name,
    species: input.species,
    breed: input.breed ?? null,
    sex: input.sex,
    dateOfBirth: input.dateOfBirth ?? null,
    weightKg: input.weightKg ?? null,
    colorMarkings: input.colorMarkings ?? null,
    photoUri: input.photoUri ?? null,
    microchipId: input.microchipId ?? null,
    isArchived: input.isArchived ?? false,
    createdAt: now,
    updatedAt: now,
  };

  db.insert(pets).values(row).run();

  return {
    ...row,
    species: row.species as Pet['species'],
    sex: row.sex as Pet['sex'],
  } as Pet;
}

export function updatePet(id: string, updates: Partial<PetInput>): Pet | null {
  const now = nowISO();

  db.update(pets)
    .set({ ...updates, updatedAt: now } as any)
    .where(eq(pets.id, id))
    .run();

  return fetchPetById(id);
}

export function archivePet(id: string): void {
  const now = nowISO();
  db.update(pets)
    .set({ isArchived: true, updatedAt: now })
    .where(eq(pets.id, id))
    .run();
}

export function deletePet(id: string): void {
  db.delete(pets).where(eq(pets.id, id)).run();
}
