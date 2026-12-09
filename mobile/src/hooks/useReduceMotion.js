import { useTheme } from '../theme/ThemeContext';

/**
 * Reads shared OS reduced-motion preference from ThemeProvider.
 * Eliminates duplicate AccessibilityInfo listeners across glass cards and dock items.
 */
export function useReduceMotion() {
  const { reduceMotion } = useTheme();
  return Boolean(reduceMotion);
}
