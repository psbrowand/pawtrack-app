# PawTrack — Product Roadmap

10 phases from foundation to production launch.

---

## Phase 1 — Foundation & Architecture ✅ (current)
**Goal:** Runnable skeleton with all core infrastructure wired up.

- [x] Expo SDK 54 + TypeScript (strict) scaffold
- [x] `/src` folder structure (components, screens, navigation, store, services, hooks, utils, constants, types, assets, db)
- [x] Design system: earthy green palette, dark mode, typography scale, spacing scale (4px), shadows, border radius
- [x] React Navigation v7: 5-tab bottom bar (Dashboard, Pets, Activity, Health, Profile), each with a native stack
- [x] expo-sqlite + Drizzle ORM schema (pets, activities, health_records, reminders tables)
- [x] Zustand v5 stores (petsSlice, activitiesSlice)
- [x] DB initialisation service with WAL mode + foreign keys
- [x] GitHub repo: pawtrack-app
- [x] DECISIONS.md, ROADMAP.md, README.md

---

## Phase 2 — Pet Profiles CRUD
**Goal:** Users can add, view, edit, and archive pets. Local data persists across restarts.

- [ ] Add Pet flow: species picker, name, birth date, breed, sex, weight, photo (from camera roll)
- [ ] Pet list with species avatars and key stats
- [ ] Pet detail screen: full profile, tabs (Overview / Activity / Health)
- [ ] Edit and archive flows
- [ ] Drizzle ORM read/write helpers for pets table
- [ ] Connect `usePetsStore` to database (load on app start)
- [ ] Theme context provider (consolidate colors.ts + theme.ts)
- [ ] `useDatabase` hook for safe async DB calls

---

## Phase 3 — Activity Logging
**Goal:** Users can log, browse, and filter activities per pet.

- [ ] Log Activity flow: type picker, start/end time, distance, notes
- [ ] Activity feed with infinite scroll (paginated Drizzle query)
- [ ] Today's activity summary card on Dashboard
- [ ] Activity detail view
- [ ] Filter by pet and date range
- [ ] Drizzle-kit migration runner (`useMigrations` + generated files)
- [ ] Weekly activity totals (walk distance, duration)

---

## Phase 4 — Health Records
**Goal:** Complete health timeline: vet visits, vaccinations, medication, weight tracking.

- [ ] Add health record flow (type-specific forms per HealthRecordType)
- [ ] Health timeline screen grouped by month
- [ ] Weight chart (LineChart via react-native-chart-kit or Victory Native)
- [ ] Vaccination / medication status badges (up-to-date / overdue)
- [ ] Next due date alerts surfaced on Dashboard
- [ ] Health record detail and edit
- [ ] Photo attachment for vet documents (expo-image-picker)

---

## Phase 5 — Reminders & Notifications
**Goal:** Users receive push reminders for recurring care tasks.

- [ ] Create reminder flow (type, pet, due date, frequency)
- [ ] Reminders list screen with toggle enable/disable
- [ ] expo-notifications integration (permission request, scheduling)
- [ ] Background task runner for recurring reminders
- [ ] Snooze and mark-complete actions from notification
- [ ] Dashboard upcoming reminders widget

---

## Phase 6 — Dashboard v2
**Goal:** Dashboard becomes the command centre: glanceable stats, quick actions, alerts.

- [ ] Today's summary: steps/distance, meals, upcoming reminders
- [ ] Quick-add FAB: log walk, log feeding, add health record
- [ ] Pet selector carousel (switch active pet without leaving Dashboard)
- [ ] Overdue reminders and health alerts
- [ ] "This week" activity sparklines

---

## Phase 7 — Profile & Settings
**Goal:** Personalisation, data control, and appearance options.

- [ ] Edit profile name and avatar
- [ ] Weight unit preference (kg / lbs)
- [ ] Date format preference
- [ ] Manual dark mode toggle (override system)
- [ ] Export data as CSV or JSON
- [ ] About screen: version, changelog, open-source licenses

---

## Phase 8 — Multiple Pets & Household
**Goal:** Support households with multiple pets seamlessly.

- [ ] Household concept: group pets under one account
- [ ] Global activity feed across all pets
- [ ] Cross-pet health comparison (weight trends)
- [ ] Pet sharing (read-only view for a partner)
- [ ] Per-pet colour accent

---

## Phase 9 — Cloud Sync (optional)
**Goal:** Data lives on-device but syncs to cloud for backup and multi-device.

- [ ] Evaluate: Supabase vs Firebase vs custom API
- [ ] Authentication (magic link / social sign-in)
- [ ] Conflict resolution strategy (last-write-wins per record)
- [ ] Offline-first: local SQLite is always authoritative
- [ ] Sync status indicator in Profile

---

## Phase 10 — App Store Launch
**Goal:** Production-quality polish and store submission.

- [ ] EAS Build configuration (iOS + Android production profiles)
- [ ] App icon and splash screen final assets
- [ ] Onboarding flow (3-screen introduction)
- [ ] App Store Connect + Google Play Console setup
- [ ] Privacy policy and terms of service
- [ ] Accessibility audit (VoiceOver / TalkBack)
- [ ] Performance profiling and optimisation (Flashlist, memoisation)
- [ ] Crash reporting (Sentry + EAS Insights)
- [ ] Submit for review
