import React, { createContext, useContext, useState, useMemo, useEffect, useCallback } from 'react';
import { AccessibilityInfo } from 'react-native';
import { lightColors, darkColors, spacing, radii, typography, shadows } from './tokens';
import { storageService } from '../services/storageService';

const ThemeContext = createContext({
  isDark: false,
  reduceMotion: false,
  colors: lightColors,
  spacing,
  radii,
  typography,
  shadows,
  toggleTheme: () => {},
  setTheme: () => {},
});

export const ThemeProvider = ({ children }) => {
  // Default to atmospheric Dark Mode matching the primary visual system;
  // restored user Light/Dark preference overrides when present.
  const [isDark, setIsDark] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Restore previous session theme + listen once to OS Reduce Motion preference
  useEffect(() => {
    let isMounted = true;
    storageService.getTheme().then((savedDark) => {
      if (isMounted && typeof savedDark === 'boolean') {
        setIsDark(savedDark);
      }
    }).catch(() => {});

    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (isMounted) setReduceMotion(Boolean(enabled));
      })
      .catch(() => {});

    const motionSub = AccessibilityInfo.addEventListener?.(
      'reduceMotionChanged',
      (enabled) => {
        if (isMounted) setReduceMotion(Boolean(enabled));
      }
    );

    return () => {
      isMounted = false;
      motionSub?.remove?.();
    };
  }, []);

  const colors = useMemo(() => (isDark ? darkColors : lightColors), [isDark]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      storageService.saveTheme(next);
      return next;
    });
  }, []);

  const setTheme = useCallback((mode) => {
    const next = mode === 'dark';
    setIsDark(next);
    storageService.saveTheme(next);
  }, []);

  const value = useMemo(
    () => ({
      isDark,
      reduceMotion,
      colors,
      spacing,
      radii,
      typography,
      shadows,
      toggleTheme,
      setTheme,
    }),
    [isDark, reduceMotion, colors, toggleTheme, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
