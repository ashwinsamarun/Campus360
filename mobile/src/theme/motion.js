import { Easing } from 'react-native';

/**
 * Calibrated Lumos animation durations (ms).
 * Tuned for fast native-feeling transitions without theatrical delays.
 */
export const MOTION_DURATIONS = {
  press: 110,
  release: 170,
  quick: 180,
  standard: 220,
  sheetEnter: 240,
  sheetExit: 180,
  screen: 260,
  progress: 340,
};

/**
 * Shared native-driver spring presets (critical/underdamped without excessive bounce).
 */
export const MOTION_SPRINGS = {
  pressIn: {
    speed: 48,
    bounciness: 0,
    useNativeDriver: true,
  },
  pressOut: {
    speed: 36,
    bounciness: 3,
    useNativeDriver: true,
  },
  tabPill: {
    stiffness: 320,
    damping: 28,
    mass: 0.9,
    useNativeDriver: true,
  },
  tabIcon: {
    stiffness: 360,
    damping: 24,
    mass: 0.85,
    useNativeDriver: true,
  },
  sheetOpen: {
    stiffness: 290,
    damping: 27,
    mass: 0.9,
    useNativeDriver: true,
  },
  metricPulse: {
    stiffness: 300,
    damping: 22,
    mass: 0.9,
    useNativeDriver: true,
  },
};

export const MOTION_EASING = {
  standard: Easing.bezier(0.22, 1, 0.36, 1),
  exit: Easing.in(Easing.quad),
  linear: Easing.linear,
};
