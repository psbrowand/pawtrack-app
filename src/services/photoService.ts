/**
 * Photo picking and processing for pet avatars.
 * Uses expo-image-picker for selection and expo-image-manipulator for cropping.
 */
import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

const AVATAR_SIZE = 400; // px — square crop target

export interface PhotoResult {
  uri: string;
  width: number;
  height: number;
}

/** Launch the device photo library and return a square-cropped avatar URI. */
export async function pickPhoto(): Promise<PhotoResult | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.85,
  });

  if (result.canceled || result.assets.length === 0) return null;

  const asset = result.assets[0];
  return cropToSquare(asset.uri, asset.width, asset.height);
}

/** Launch the camera and return a square-cropped avatar URI. */
export async function takePhoto(): Promise<PhotoResult | null> {
  const perm = await ImagePicker.requestCameraPermissionsAsync();
  if (!perm.granted) return null;

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.85,
  });

  if (result.canceled || result.assets.length === 0) return null;

  const asset = result.assets[0];
  return cropToSquare(asset.uri, asset.width, asset.height);
}

/** Resize to AVATAR_SIZE square. */
async function cropToSquare(
  uri: string,
  width: number,
  height: number,
): Promise<PhotoResult> {
  const size = Math.min(width, height);
  const originX = Math.floor((width - size) / 2);
  const originY = Math.floor((height - size) / 2);

  const manipulated = await manipulateAsync(
    uri,
    [
      { crop: { originX, originY, width: size, height: size } },
      { resize: { width: AVATAR_SIZE, height: AVATAR_SIZE } },
    ],
    { compress: 0.85, format: SaveFormat.JPEG },
  );

  return {
    uri: manipulated.uri,
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
  };
}
