/**
 * Re-exports the database instance and initialiser from src/db/database.ts.
 * Import directly from '@db' or 'src/db/database' in production code;
 * this barrel exists so that future services (sync, backup) can be co-located here.
 */
export { db, initDatabase } from '../db/database';
