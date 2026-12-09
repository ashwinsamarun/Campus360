import { Platform, Vibration } from 'react-native';

/**
 * Lightweight zero-dependency haptic feedback utility.
 * Uses native subtle micro-pulses where supported without introducing extra packages.
 */
export function triggerHaptic(type = 'selection') {
  if (Platform.OS === 'web') return;
  try {
    if (type === 'success') {
      Vibration.vibrate([0, 12, 35, 16]);
      return;
    }
    if (type === 'warning') {
      Vibration.vibrate([0, 18, 40, 18]);
      return;
    }
    if (type === 'light') {
      Vibration.vibrate(10);
      return;
    }
    // selection
    Vibration.vibrate(6);
  } catch (_e) {
    // Ignore on platforms/devices without vibrator hardware
  }
}
