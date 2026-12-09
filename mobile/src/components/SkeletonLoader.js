import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useReduceMotion } from '../hooks/useReduceMotion';

export default function SkeletonLoader({
  width = '100%',
  height = 20,
  borderRadius = 8,
  style,
}) {
  const { isDark } = useTheme();
  const reduceMotion = useReduceMotion();
  const [opacityAnim] = useState(() => new Animated.Value(reduceMotion ? 0.5 : 0.32));

  useEffect(() => {
    if (reduceMotion) {
      opacityAnim.setValue(0.5);
      return;
    }
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(opacityAnim, {
          toValue: 0.72,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.32,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [opacityAnim, reduceMotion]);

  const baseColor = isDark ? 'rgba(186, 214, 255, 0.14)' : 'rgba(15, 23, 42, 0.08)';

  return (
    <Animated.View
      style={[
        styles.skeleton,
        {
          width,
          height,
          borderRadius,
          backgroundColor: baseColor,
          opacity: opacityAnim,
        },
        style,
      ]}
    />
  );
}

export function SkeletonCard({ height = 114, style }) {
  const { colors, radii } = useTheme();

  return (
    <View
      style={[
        styles.cardContainer,
        {
          height,
          backgroundColor: colors.glassSurface,
          borderColor: colors.cardBorder,
          borderRadius: radii.card,
        },
        style,
      ]}
    >
      <View style={styles.cardHeader}>
        <SkeletonLoader width={44} height={44} borderRadius={22} />
        <View style={styles.cardHeaderLines}>
          <SkeletonLoader width="65%" height={14} borderRadius={6} style={{ marginBottom: 6 }} />
          <SkeletonLoader width="40%" height={10} borderRadius={5} />
        </View>
      </View>
      <View style={styles.cardBody}>
        <SkeletonLoader width="90%" height={12} borderRadius={6} style={{ marginBottom: 6 }} />
        <SkeletonLoader width="50%" height={10} borderRadius={5} />
      </View>
    </View>
  );
}

export function SkeletonList({ count = 3 }) {
  return (
    <View style={{ gap: 12 }}>
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCard key={idx} height={108} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    overflow: 'hidden',
  },
  cardContainer: {
    padding: 18,
    borderWidth: 1,
    marginBottom: 14,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardHeaderLines: {
    flex: 1,
    marginLeft: 12,
  },
  cardBody: {
    marginTop: 10,
  },
});
