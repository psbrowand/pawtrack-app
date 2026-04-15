/**
 * Core domain model types for PawTrack.
 * These mirror the DB schema and are used throughout the app.
 */

// ---------------------------------------------------------------------------
// Pet
// ---------------------------------------------------------------------------

export type PetSpecies =
  | 'dog'
  | 'cat'
  | 'bird'
  | 'rabbit'
  | 'hamster'
  | 'fish'
  | 'reptile'
  | 'other';

export type PetSex = 'male' | 'female' | 'unknown';

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string | null;
  sex: PetSex;
  dateOfBirth: string | null;       // ISO date string YYYY-MM-DD
  weightKg: number | null;
  colorMarkings: string | null;
  photoUri: string | null;
  microchipId: string | null;
  isArchived: boolean;
  createdAt: string;                // ISO datetime
  updatedAt: string;
}

export type PetInput = Omit<Pet, 'id' | 'createdAt' | 'updatedAt'>;

// ---------------------------------------------------------------------------
// Activity
// ---------------------------------------------------------------------------

export type ActivityType =
  | 'walk'
  | 'run'
  | 'play'
  | 'training'
  | 'swim'
  | 'grooming'
  | 'feeding'
  | 'rest'
  | 'other';

export interface Activity {
  id: string;
  petId: string;
  type: ActivityType;
  startedAt: string;                // ISO datetime
  endedAt: string | null;           // null = ongoing
  durationMinutes: number | null;
  distanceMeters: number | null;
  caloriesBurned: number | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export type ActivityInput = Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>;

// ---------------------------------------------------------------------------
// Health record
// ---------------------------------------------------------------------------

export type HealthRecordType =
  | 'vet_visit'
  | 'vaccination'
  | 'medication'
  | 'weight'
  | 'dental'
  | 'surgery'
  | 'lab_result'
  | 'parasite_treatment'
  | 'allergy'
  | 'other';

export interface HealthRecord {
  id: string;
  petId: string;
  type: HealthRecordType;
  title: string;
  description: string | null;
  date: string;                     // ISO date string
  vetName: string | null;
  clinicName: string | null;
  cost: number | null;              // in user's currency, minor units (cents)
  currency: string;                 // ISO 4217 e.g. "USD"
  attachmentUris: string | null;    // JSON-serialized string[]
  nextDueDate: string | null;       // ISO date string — for recurring records
  createdAt: string;
  updatedAt: string;
}

export type HealthRecordInput = Omit<HealthRecord, 'id' | 'createdAt' | 'updatedAt'>;

// ---------------------------------------------------------------------------
// Reminder
// ---------------------------------------------------------------------------

export type ReminderType =
  | 'medication'
  | 'vet_appointment'
  | 'vaccination'
  | 'grooming'
  | 'feeding'
  | 'activity'
  | 'custom';

export type ReminderFrequency =
  | 'once'
  | 'daily'
  | 'weekly'
  | 'biweekly'
  | 'monthly'
  | 'quarterly'
  | 'yearly'
  | 'custom';

export interface Reminder {
  id: string;
  petId: string;
  type: ReminderType;
  title: string;
  description: string | null;
  dueAt: string;                    // ISO datetime
  frequency: ReminderFrequency;
  customIntervalDays: number | null; // used when frequency = 'custom'
  isEnabled: boolean;
  isCompleted: boolean;
  completedAt: string | null;
  notificationId: string | null;    // expo-notifications id
  createdAt: string;
  updatedAt: string;
}

export type ReminderInput = Omit<Reminder, 'id' | 'createdAt' | 'updatedAt'>;
