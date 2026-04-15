import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { FontSize, FontWeight, Spacing } from '../../constants';
import { pickPhoto, takePhoto } from '../../services/photoService';
import type { PetSpecies } from '../../types/models';
import { speciesEmoji } from '../../utils/pet';

interface Props {
  uri: string | null;
  species: PetSpecies;
  onPhotoSelected: (uri: string) => void;
  onPhotoRemoved: () => void;
}

export function PhotoPicker({ uri, species, onPhotoSelected, onPhotoRemoved }: Props) {
  const { colors } = useTheme();
  const [loading, setLoading] = useState(false);

  const handlePress = () => {
    Alert.alert('Pet Photo', 'Choose a source', [
      {
        text: 'Camera',
        onPress: async () => {
          setLoading(true);
          try {
            const result = await takePhoto();
            if (result) onPhotoSelected(result.uri);
          } finally {
            setLoading(false);
          }
        },
      },
      {
        text: 'Photo Library',
        onPress: async () => {
          setLoading(true);
          try {
            const result = await pickPhoto();
            if (result) onPhotoSelected(result.uri);
          } finally {
            setLoading(false);
          }
        },
      },
      ...(uri
        ? [{ text: 'Remove Photo', style: 'destructive' as const, onPress: onPhotoRemoved }]
        : []),
      { text: 'Cancel', style: 'cancel' as const },
    ]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.avatar, { backgroundColor: colors.primaryContainer }]}
        activeOpacity={0.7}
        onPress={handlePress}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color={colors.primary} />
        ) : uri ? (
          <Image source={{ uri }} style={styles.image} />
        ) : (
          <Text style={styles.emoji}>{speciesEmoji(species)}</Text>
        )}
        <View style={[styles.badge, { backgroundColor: colors.primary }]}>
          <Ionicons name="camera" size={14} color="#fff" />
        </View>
      </TouchableOpacity>
      <Text style={[styles.hint, { color: colors.textTertiary }]}>Tap to set photo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: Spacing[1] },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: { width: 100, height: 100, borderRadius: 50 },
  emoji: { fontSize: 40 },
  badge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hint: { fontSize: FontSize.xs },
});
