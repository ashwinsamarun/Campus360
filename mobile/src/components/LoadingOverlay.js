import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, Modal, Animated, Easing, ActivityIndicator, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { useReduceMotion } from '../hooks/useReduceMotion';

export default function LoadingOverlay({
  visible = false,
  message = 'Loading...',
  subtext = 'Please wait a moment',
}) {
  const { isDark, colors, radii, shadows } = useTheme();
  const reduceMotion = useReduceMotion();
  const [pulseAnim] = useState(() => new Animated.Value(reduceMotion ? 1 : 0.96));
  const [fadeAnim] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!visible) {
      fadeAnim.setValue(0);
      return;
    }

    if (reduceMotion) {
      fadeAnim.setValue(1);
      pulseAnim.setValue(1);
      return;
    }

    const fade = Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    });
    fade.start();

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.03,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.96,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    return () => {
      fade.stop();
      pulse.stop();
    };
  }, [visible, reduceMotion, fadeAnim, pulseAnim]);

  if (!visible) return null;

  return (
    <Modal transparent animationType="none" visible={visible}>
      <Animated.View
        style={[
          styles.backdrop,
          {
            opacity: fadeAnim,
            backgroundColor: isDark ? 'rgba(4, 7, 16, 0.72)' : 'rgba(15, 23, 42, 0.35)',
          },
        ]}
      >
        <Animated.View
          style={[
            styles.card,
            shadows.floatingNav,
            {
              backgroundColor: colors.glassSurfaceElevated,
              borderColor: colors.glassBorder,
              borderRadius: radii.xl,
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <LinearGradient
            pointerEvents="none"
            colors={colors.glassSheen}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[StyleSheet.absoluteFillObject, { borderRadius: radii.xl }]}
          />
          <View
            pointerEvents="none"
            style={[styles.topRim, { backgroundColor: colors.glassHighlight }]}
          />

          <ActivityIndicator
            size="large"
            color={isDark ? colors.accentGold : colors.accent}
            style={styles.spinner}
          />

          <Text style={[styles.message, { color: colors.textPrimary }]}>
            {message}
          </Text>

          {subtext ? (
            <Text style={[styles.subtext, { color: colors.textSecondary }]}>
              {subtext}
            </Text>
          ) : null}
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: 230,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  topRim: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: 1,
    opacity: 0.8,
  },
  spinner: {
    marginBottom: 16,
  },
  message: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  subtext: {
    fontSize: 12,
    textAlign: 'center',
  },
});
