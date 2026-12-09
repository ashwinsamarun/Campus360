import { MOTION_DURATIONS, MOTION_EASING } from '../theme/motion';

/**
 * Shared Bottom Tab Navigator options for all five Lumos role portals.
 * Enables subtle shift transitions, preserves tab state, and respects Reduce Motion.
 */
export function getCelestialTabScreenOptions(reduceMotion = false) {
  return {
    headerShown: false,
    lazy: true,
    detachInactiveScreens: false,
    animation: reduceMotion ? 'none' : 'shift',
    transitionSpec: {
      animation: 'timing',
      config: {
        duration: reduceMotion ? 0 : MOTION_DURATIONS.quick,
        easing: MOTION_EASING.standard,
      },
    },
    sceneStyle: { backgroundColor: 'transparent' },
  };
}
