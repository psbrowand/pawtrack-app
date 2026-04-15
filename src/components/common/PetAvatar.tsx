import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { speciesEmoji } from '../../utils/pet';
import type { PetSpecies } from '../../types/models';

interface Props {
  uri: string | null;
  species: PetSpecies;
  size?: number;
}

export function PetAvatar({ uri, species, size = 52 }: Props) {
  const { colors } = useTheme();
  const radius = size / 2;

  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={[styles.image, { width: size, height: size, borderRadius: radius }]}
      />
    );
  }

  return (
    <View
      style={[
        styles.fallback,
        {
          width: size,
          height: size,
          borderRadius: radius,
          backgroundColor: colors.primaryContainer,
        },
      ]}
    >
      <Text style={{ fontSize: size * 0.45 }}>{speciesEmoji(species)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { backgroundColor: '#e0e0e0' },
  fallback: { alignItems: 'center', justifyContent: 'center' },
});
