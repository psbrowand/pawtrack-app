import * as Crypto from 'expo-crypto';

/** Generate a v4-style UUID using expo-crypto. */
export function generateId(): string {
  return Crypto.randomUUID();
}

/** ISO datetime string for "now". */
export function nowISO(): string {
  return new Date().toISOString();
}
