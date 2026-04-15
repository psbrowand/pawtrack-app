# PawTrack — Architecture Decision Records

All significant decisions about technology, structure, and approach are logged here.
Format: **decision** → _rationale_ → alternatives considered

---

## Phase 1 — Foundation & Architecture

### ADR-001: React Native + Expo over Swift/native
**Decision:** Use React Native + Expo as the app framework.
**Rationale:** User is on Windows, so Xcode is not available. Android support is a stated goal. Cross-platform coverage with a single codebase is the right trade-off at this stage.
**Alternatives:** Swift (iOS only, requires macOS), Flutter (no existing RN expertise needed).

---

### ADR-002: Expo SDK 54 (latest stable)
**Decision:** Scaffold with `create-expo-app@latest` on Expo SDK 54.
**Rationale:** Latest SDK brings React 19, React Native 0.81 (New Architecture enabled by default), improved SQLite API, and improved EAS build tooling.
**Alternatives:** Expo SDK 52/53 (older, no New Architecture by default).

---

### ADR-003: New Architecture enabled by default
**Decision:** `newArchEnabled: true` in `app.json`.
**Rationale:** Expo SDK 54 defaults to New Architecture. All dependencies chosen are compatible. Enabling it now avoids a migration later.
**Trade-offs:** Some third-party libraries are not yet New Arch compatible — avoided in dependency selection.

---

### ADR-004: expo-sqlite + Drizzle ORM
**Decision:** Local SQLite via `expo-sqlite` v16, with Drizzle ORM for type-safe queries.
**Rationale:** expo-sqlite ships with Expo, has WAL mode and foreign-key support. Drizzle provides TypeScript schema inferred types without code generation overhead.
**Alternatives:** WatermelonDB (complex setup), AsyncStorage (no relational model), SQLite without ORM (verbose queries).

---

### ADR-005: Drizzle DDL bootstrap (Phase 1) over migration runner
**Decision:** Run `CREATE TABLE IF NOT EXISTS` SQL directly in `initializeDatabase()` for Phase 1 rather than using drizzle-kit's migration runner.
**Rationale:** Avoids needing to generate and bundle migration files during initial development. Tables are idempotent on restart.
**Migration plan:** Phase 3 will introduce drizzle-kit generated migrations (stored in `src/db/migrations/`) and the `useMigrations` hook to handle schema evolution.

---

### ADR-006: Zustand v5 (separate stores per domain)
**Decision:** One Zustand store per domain slice (`usePetsStore`, `useActivitiesStore`) rather than a single combined store.
**Rationale:** Keeps each slice self-contained and testable. React components only subscribe to the slice they care about, minimising re-renders.
**Alternatives:** Single combined store with the slice pattern (valid but adds indirection), Redux Toolkit (heavier, more boilerplate).

---

### ADR-007: React Navigation v7 (native-stack + bottom-tabs)
**Decision:** Use `@react-navigation/native-stack` for each tab's stack and `@react-navigation/bottom-tabs` for the root tab bar.
**Rationale:** Native stack uses platform-native animation controllers for the best performance on both iOS and Android. Bottom tabs is the standard mobile navigation pattern.
**Alternatives:** Expo Router (file-based, good but adds indirection for a v1 product); JS stack (worse animation performance).

---

### ADR-008: Full TypeScript strict mode
**Decision:** `"strict": true` in tsconfig.json.
**Rationale:** Catches null/undefined mismatches early, critical for a data-heavy app where wrong types could corrupt pet health records.
**Trade-offs:** Slightly more verbose typing at call sites.

---

### ADR-009: earthy green (#2D6A4F) design system with automatic dark mode
**Decision:** Use `#2D6A4F` (forest green) as the brand primary, with automatic light/dark mode via `useColorScheme`.
**Rationale:** Pet apps benefit from a natural, calm palette. Earthy green reads well on both light and dark backgrounds. Automatic dark mode follows device preference without a user toggle in Phase 1.
**Implementation:** Two parallel color sets in `src/constants/colors.ts` (`LightColors`, `DarkColors`), consumed via the `useTheme()` hook.

---

### ADR-010: Two-layer color system (colors.ts + theme.ts)
**Decision:** Keep `colors.ts` as the runtime-consumed token set (used by `useTheme`) and `theme.ts` as a comprehensive composed design system for future tooling.
**Rationale:** `colors.ts` was the first file created and all screens are already importing from it. `theme.ts` provides the full design system spec (spacing, shadows, animation) for design tooling and documentation.
**Future:** Phase 2 will consolidate into a single theme context provider.

---

### ADR-011: @expo/vector-icons (Ionicons)
**Decision:** Use Ionicons from `@expo/vector-icons` for all icons.
**Rationale:** Ships with Expo, zero additional setup, comprehensive icon library. Ionicons has both outline and filled variants for active/inactive tab states.
**Alternatives:** react-native-vector-icons (requires native linking), custom SVG icons (too early for this).

---
