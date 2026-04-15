import type { Config } from 'drizzle-kit';

export default {
  schema: './src/db/schema.ts',
  out: './src/db/migrations',
  dialect: 'sqlite',
  driver: 'expo',
  dbCredentials: {
    url: 'pawtrack.db',
  },
  verbose: true,
  strict: true,
} satisfies Config;
