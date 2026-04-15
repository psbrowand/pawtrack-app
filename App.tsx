import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View, StyleSheet, Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { initDatabase } from './src/db/database';
import { useDatabase } from './src/hooks/useDatabase';
import { LightColors, DarkColors } from './src/constants/colors';

export default function App() {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? DarkColors : LightColors;
  const [dbReady, setDbReady] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    try {
      initDatabase();
      setDbReady(true);
    } catch (err) {
      console.error('[PawTrack] DB init failed:', err);
      setDbError(String(err));
    }
  }, []);

  if (dbError) {
    return (
      <SafeAreaProvider>
        <View style={[styles.center, { backgroundColor: colors.background }]}>
          <Text style={{ color: colors.error, textAlign: 'center', padding: 24 }}>
            Database initialisation failed:{'\n'}{dbError}
          </Text>
        </View>
      </SafeAreaProvider>
    );
  }

  if (!dbReady) {
    return (
      <SafeAreaProvider>
        <View style={[styles.center, { backgroundColor: colors.background }]}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <AppMain />
    </SafeAreaProvider>
  );
}

/** Loads pets from SQLite into Zustand, then renders the navigator. */
function AppMain() {
  useDatabase();
  return <AppNavigator />;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
