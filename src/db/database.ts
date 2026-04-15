/**
 * Database initialisation for PawTrack.
 *
 * Opens (or creates) pawtrack.db via expo-sqlite, applies the schema
 * using CREATE TABLE IF NOT EXISTS statements, and exports a typed
 * Drizzle db instance for use throughout the app.
 *
 * This module is safe to import multiple times — SQLite opens the same
 * file and Drizzle wraps the single connection.
 */
import * as SQLite from 'expo-sqlite';
import { drizzle } from 'drizzle-orm/expo-sqlite';
import * as schema from './schema';

// ─── Open database ────────────────────────────────────────────────────────────

const expo = SQLite.openDatabaseSync('pawtrack.db', { enableChangeListener: true });

// ─── Drizzle instance ─────────────────────────────────────────────────────────

export const db = drizzle(expo, { schema });

// ─── Schema migration (v1 — create tables if absent) ─────────────────────────

/**
 * Runs on app startup. Safe to call repeatedly — all statements use
 * CREATE TABLE IF NOT EXISTS so existing data is never lost.
 */
export function initDatabase(): void {
  expo.execSync(`PRAGMA journal_mode = WAL;`);
  expo.execSync(`PRAGMA foreign_keys = ON;`);

  expo.execSync(`
    CREATE TABLE IF NOT EXISTS pets (
      id               TEXT PRIMARY KEY NOT NULL,
      name             TEXT NOT NULL,
      species          TEXT NOT NULL,
      breed            TEXT,
      sex              TEXT NOT NULL DEFAULT 'unknown',
      date_of_birth    TEXT,
      weight_kg        REAL,
      color_markings   TEXT,
      photo_uri        TEXT,
      microchip_id     TEXT,
      is_archived      INTEGER NOT NULL DEFAULT 0,
      created_at       TEXT NOT NULL,
      updated_at       TEXT NOT NULL
    );
  `);

  expo.execSync(`
    CREATE TABLE IF NOT EXISTS activities (
      id               TEXT PRIMARY KEY NOT NULL,
      pet_id           TEXT NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
      type             TEXT NOT NULL,
      started_at       TEXT NOT NULL,
      ended_at         TEXT,
      duration_minutes REAL,
      distance_meters  REAL,
      calories_burned  REAL,
      notes            TEXT,
      created_at       TEXT NOT NULL,
      updated_at       TEXT NOT NULL
    );
  `);

  expo.execSync(`
    CREATE TABLE IF NOT EXISTS health_records (
      id               TEXT PRIMARY KEY NOT NULL,
      pet_id           TEXT NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
      type             TEXT NOT NULL,
      title            TEXT NOT NULL,
      description      TEXT,
      date             TEXT NOT NULL,
      vet_name         TEXT,
      clinic_name      TEXT,
      cost             INTEGER,
      currency         TEXT NOT NULL DEFAULT 'USD',
      attachment_uris  TEXT,
      next_due_date    TEXT,
      created_at       TEXT NOT NULL,
      updated_at       TEXT NOT NULL
    );
  `);

  expo.execSync(`
    CREATE TABLE IF NOT EXISTS reminders (
      id                    TEXT PRIMARY KEY NOT NULL,
      pet_id                TEXT NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
      type                  TEXT NOT NULL,
      title                 TEXT NOT NULL,
      description           TEXT,
      due_at                TEXT NOT NULL,
      frequency             TEXT NOT NULL DEFAULT 'once',
      custom_interval_days  INTEGER,
      is_enabled            INTEGER NOT NULL DEFAULT 1,
      is_completed          INTEGER NOT NULL DEFAULT 0,
      completed_at          TEXT,
      notification_id       TEXT,
      created_at            TEXT NOT NULL,
      updated_at            TEXT NOT NULL
    );
  `);

  // Indexes for common query patterns
  expo.execSync(`
    CREATE INDEX IF NOT EXISTS idx_activities_pet_id ON activities(pet_id);
    CREATE INDEX IF NOT EXISTS idx_activities_started_at ON activities(started_at);
    CREATE INDEX IF NOT EXISTS idx_health_records_pet_id ON health_records(pet_id);
    CREATE INDEX IF NOT EXISTS idx_health_records_date ON health_records(date);
    CREATE INDEX IF NOT EXISTS idx_reminders_pet_id ON reminders(pet_id);
    CREATE INDEX IF NOT EXISTS idx_reminders_due_at ON reminders(due_at);
  `);
}
