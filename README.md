# PawTrack

A cross-platform pet tracking app built with **React Native + Expo + TypeScript**.

Track your pets' health, activities, vet visits, medications, and care reminders — all in one place.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native 0.81 + Expo SDK 54 |
| Language | TypeScript 5.9 (strict) |
| Navigation | React Navigation v7 (native-stack + bottom-tabs) |
| Database | expo-sqlite + Drizzle ORM v0.45 |
| State | Zustand v5 |
| Icons | @expo/vector-icons (Ionicons) |

## Project Structure

```
PawTrack/
├── src/
│   ├── components/     # Shared UI components
│   ├── constants/      # Theme, colors, typography, spacing
│   ├── db/             # Drizzle ORM schema + migrations
│   ├── hooks/          # Custom React hooks
│   ├── navigation/     # Stack + tab navigators
│   ├── screens/        # One folder per tab (Dashboard, Pets, Activity, Health, Profile)
│   ├── services/       # Database initialisation
│   ├── store/          # Zustand slices
│   ├── types/          # Domain models + nav types
│   └── utils/          # Pure helpers
├── App.tsx             # Entry point (DB init + NavigationContainer)
├── babel.config.js
├── drizzle.config.ts
└── app.json
```

## Getting Started

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android/iOS) or press `w` for web.

## Design System

Color palette based on **earthy forest green** (#2D6A4F family) with automatic dark mode support.
See `src/constants/theme.ts` and `src/constants/colors.ts` for the full token set.

## Roadmap

See [ROADMAP.md](./ROADMAP.md) for the full 10-phase plan.

## PM

Sam Browand
