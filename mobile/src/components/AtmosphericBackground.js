import React, { memo } from 'react';
import { StyleSheet, View, Image, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';

const atmosphericSkyBg = require('../../assets/atmospheric_sky_bg.jpg');

const BackdropLayer = memo(function BackdropLayer({ isDark, colors, imageOpacity }) {
  return (
    <>
      {/* 1. Softly blurred atmospheric sky background image */}
      <Image
        source={atmosphericSkyBg}
        style={[styles.bgImage, { opacity: imageOpacity }]}
        resizeMode="cover"
        blurRadius={Platform.OS === 'ios' ? 22 : 10}
      />

      {/* 2. Layered gradient veil balancing contrast in Dark & Light modes */}
      <LinearGradient
        pointerEvents="none"
        colors={colors.backgroundGradient}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />

      {/* 3. Subtle Sapphire, Indigo & Champagne ambient lighting orbs */}
      <View
        pointerEvents="none"
        style={[
          styles.ambientOrb,
          styles.orbTopLeft,
          {
            backgroundColor: isDark
              ? 'rgba(96, 165, 250, 0.13)'
              : 'rgba(59, 130, 246, 0.09)',
          },
        ]}
      />
      <View
        pointerEvents="none"
        style={[
          styles.ambientOrb,
          styles.orbCenterGlow,
          {
            backgroundColor: isDark
              ? 'rgba(129, 140, 248, 0.09)'
              : 'rgba(255, 255, 255, 0.24)',
          },
        ]}
      />
      <View
        pointerEvents="none"
        style={[
          styles.ambientOrb,
          styles.orbBottomRight,
          {
            backgroundColor: isDark
              ? 'rgba(212, 175, 55, 0.08)'
              : 'rgba(212, 175, 55, 0.08)',
          },
        ]}
      />
    </>
  );
});

/**
 * Celestial Glass atmospheric sky backdrop.
 * Supports adaptive density overlays ('normal' | 'dense' | 'hero') to protect text contrast
 * across both Midnight Navy Dark Mode and Frosted Light Mode.
 */
export default function AtmosphericBackground({ children, style, density = 'normal' }) {
  const { isDark, colors } = useTheme();

  const imageOpacity = isDark
    ? density === 'dense'
      ? 0.42
      : density === 'hero'
      ? 0.62
      : 0.54
    : density === 'dense'
    ? 0.85
    : 0.94;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.canvas },
        style,
      ]}
    >
      <BackdropLayer isDark={isDark} colors={colors} imageOpacity={imageOpacity} />

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  bgImage: {
    position: 'absolute',
    top: -12,
    left: -12,
    right: -12,
    bottom: -12,
    width: '106%',
    height: '106%',
  },
  ambientOrb: {
    position: 'absolute',
    borderRadius: 9999,
  },
  orbTopLeft: {
    width: 340,
    height: 340,
    top: -90,
    left: -90,
  },
  orbCenterGlow: {
    width: 380,
    height: 380,
    top: '28%',
    right: -140,
  },
  orbBottomRight: {
    width: 280,
    height: 280,
    bottom: -70,
    right: -60,
  },
});
