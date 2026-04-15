/**
 * PawTrack — Drizzle ORM Schema (expo-sqlite / SQLite)
 * Column names match the domain model in src/types/models.ts exactly.
 *
 * Table overview:
 *   pets            — core pet profiles
 *   activities      — exercise, walks, play sessions
 *   health_records  — vet visits, vaccinations, weight logs
 *   reminders       — scheduled notifications / tasks
 */

import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { relations } from 'drizzle-orm';

// ─── pets ─────────────────────────────────────────────────────────────────────

export const pets = sqliteTable('pets', {
  id:            text('id').primaryKey().notNull(),
  name:          text('name').notNull(),
  species:       text('species', {
                   enum: ['dog', 'cat', 'bird', 'rabbit', 'hamster', 'fish', 'reptile', 'other'],
                 }).notNull().default('other'),
  breed:         text('breed'),
  dateOfBirth:   text('date_of_birth'),              // YYYY-MM-DD
  sex:           text('sex', {
                   enum: ['male', 'female', 'unknown'],
                 }).notNull().default('unknown'),
  weightKg:      real('weight_kg'),
  colorMarkings: text('color_markings'),
  photoUri:      text('photo_uri'),
  microchipId:   text('microchip_id'),
  isArchived:    integer('is_archived', { mode: 'boolean' }).notNull().default(false),
  createdAt:     text('created_at').notNull(),        // ISO datetime
  updatedAt:     text('updated_at').notNull(),
});

// ─── activities ───────────────────────────────────────────────────────────────

export const activities = sqliteTable('activities', {
  id:              text('id').primaryKey().notNull(),
  petId:           text('pet_id').notNull().references(() => pets.id, { onDelete: 'cascade' }),
  type:            text('type', {
                     enum: ['walk', 'run', 'play', 'training', 'swim', 'grooming', 'feeding', 'rest', 'other'],
                   }).notNull().default('other'),
  startedAt:       text('started_at').notNull(),      // ISO datetime
  endedAt:         text('ended_at'),                  // null = ongoing
  durationMinutes: integer('duration_minutes'),
  distanceMeters:  real('distance_meters'),
  caloriesBurned:  integer('calories_burned'),
  notes:           text('notes'),
  createdAt:       text('created_at').notNull(),
  updatedAt:       text('updated_at').notNull(),
});

// ─── health_records ───────────────────────────────────────────────────────────

export const healthRecords = sqliteTable('health_records', {
  id:             text('id').primaryKey().notNull(),
  petId:          text('pet_id').notNull().references(() => pets.id, { onDelete: 'cascade' }),
  type:           text('type', {
                    enum: [
                      'vet_visit', 'vaccination', 'medication', 'weight',
                      'dental', 'surgery', 'lab_result', 'parasite_treatment',
                      'allergy', 'other',
                    ],
                  }).notNull().default('other'),
  title:          text('title').notNull(),
  description:    text('description'),
  date:           text('date').notNull(),             // ISO date string
  vetName:        text('vet_name'),
  clinicName:     text('clinic_name'),
  cost:           integer('cost'),                   // minor units (cents)
  currency:       text('currency').notNull().default('USD'),
  attachmentUris: text('attachment_uris'),           // JSON-serialized string[]
  nextDueDate:    text('next_due_date'),
  createdAt:      text('created_at').notNull(),
  updatedAt:      text('updated_at').notNull(),
});

// ─── reminders ────────────────────────────────────────────────────────────────

export const reminders = sqliteTable('reminders', {
  id:                text('id').primaryKey().notNull(),
  petId:             text('pet_id').notNull().references(() => pets.id, { onDelete: 'cascade' }),
  type:              text('type', {
                       enum: ['medication', 'vet_appointment', 'vaccination', 'grooming', 'feeding', 'activity', 'custom'],
                     }).notNull().default('custom'),
  title:             text('title').notNull(),
  description:       text('description'),
  dueAt:             text('due_at').notNull(),        // ISO datetime
  frequency:         text('frequency', {
                       enum: ['once', 'daily', 'weekly', 'biweekly', 'monthly', 'quarterly', 'yearly', 'custom'],
                     }).notNull().default('once'),
  customIntervalDays: integer('custom_interval_days'),
  isEnabled:         integer('is_enabled', { mode: 'boolean' }).notNull().default(true),
  isCompleted:       integer('is_completed', { mode: 'boolean' }).notNull().default(false),
  completedAt:       text('completed_at'),
  notificationId:    text('notification_id'),
  createdAt:         text('created_at').notNull(),
  updatedAt:         text('updated_at').notNull(),
});

// ─── Relations ────────────────────────────────────────────────────────────────

export const petsRelations = relations(pets, ({ many }) => ({
  activities:    many(activities),
  healthRecords: many(healthRecords),
  reminders:     many(reminders),
}));

export const activitiesRelations = relations(activities, ({ one }) => ({
  pet: one(pets, { fields: [activities.petId], references: [pets.id] }),
}));

export const healthRecordsRelations = relations(healthRecords, ({ one }) => ({
  pet: one(pets, { fields: [healthRecords.petId], references: [pets.id] }),
}));

export const remindersRelations = relations(reminders, ({ one }) => ({
  pet: one(pets, { fields: [reminders.petId], references: [pets.id] }),
}));

// ─── Inferred Types ───────────────────────────────────────────────────────────

export type DbPet                 = typeof pets.$inferSelect;
export type DbPetInsert           = typeof pets.$inferInsert;
export type DbActivity            = typeof activities.$inferSelect;
export type DbActivityInsert      = typeof activities.$inferInsert;
export type DbHealthRecord        = typeof healthRecords.$inferSelect;
export type DbHealthRecordInsert  = typeof healthRecords.$inferInsert;
export type DbReminder            = typeof reminders.$inferSelect;
export type DbReminderInsert      = typeof reminders.$inferInsert;
