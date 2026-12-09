import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { useRoleAccent } from '../hooks/useRoleAccent';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_DURATIONS, MOTION_EASING, MOTION_SPRINGS } from '../theme/motion';
import { GlassMetricCard } from './CelestialGlass';
import AnimatedMetricText from './AnimatedMetricText';

/**
 * Shared Celestial Glass Profile Header + 3-Column Metric Grid.
 * Matches the centered portrait + pill handle + 3 uniform metric tiles layout
 * while preserving existing theme colors, role accents, and data.
 */
export default function ProfileIdentityHeader({
  avatar,
  iconName = 'shield-checkmark',
  name,
  pillText,
  subtitle,
  metrics = [],
  overrideRole,
  style,
}) {
  const { isDark, colors } = useTheme();
  const roleAccent = useRoleAccent(overrideRole);
  const reduceMotion = useReduceMotion();

  const [enterOpacity] = useState(() => new Animated.Value(reduceMotion ? 1 : 0));
  const [enterScale] = useState(() => new Animated.Value(reduceMotion ? 1 : 0.94));
  const [tilesRise] = useState(() => new Animated.Value(reduceMotion ? 0 : 10));

  useEffect(() => {
    if (reduceMotion) {
      enterOpacity.setValue(1);
      enterScale.setValue(1);
      tilesRise.setValue(0);
      return undefined;
    }

    enterOpacity.setValue(0);
    enterScale.setValue(0.94);
    tilesRise.setValue(10);

    const anim = Animated.parallel([
      Animated.timing(enterOpacity, {
        toValue: 1,
        duration: MOTION_DURATIONS.standard,
        easing: MOTION_EASING.standard,
        useNativeDriver: true,
      }),
      Animated.spring(enterScale, {
        toValue: 1,
        ...MOTION_SPRINGS.sheetOpen,
      }),
      Animated.timing(tilesRise, {
        toValue: 0,
        duration: MOTION_DURATIONS.standard,
        easing: MOTION_EASING.standard,
        useNativeDriver: true,
      }),
    ]);
    anim.start();
    return () => anim.stop();
  }, [reduceMotion, enterOpacity, enterScale, tilesRise]);

  return (
    <View style={[styles.wrapper, style]}>
      <Animated.View
        style={[
          styles.heroCenter,
          !reduceMotion && {
            opacity: enterOpacity,
            transform: [{ scale: enterScale }],
          },
        ]}
      >
        <View
          style={[
            styles.avatarHalo,
            {
              backgroundColor: roleAccent.soft,
              borderColor: roleAccent.border,
            },
          ]}
        >
          {avatar ? (
            <Image
              source={avatar}
              style={[styles.avatar, { borderColor: roleAccent.color }]}
              accessibilityLabel={`${name || 'User'} avatar`}
            />
          ) : (
            <View
              style={[
                styles.emblemCircle,
                {
                  backgroundColor: isDark
                    ? 'rgba(17, 24, 42, 0.85)'
                    : 'rgba(255, 255, 255, 0.85)',
                  borderColor: roleAccent.border,
                },
              ]}
            >
              <Ionicons name={iconName} size={34} color={roleAccent.color} />
            </View>
          )}
        </View>

        <Text style={[styles.name, { color: colors.textPrimary }]} numberOfLines={2}>
          {name}
        </Text>

        {pillText ? (
          <View
            style={[
              styles.pillBadge,
              {
                backgroundColor: colors.glassMedium || colors.glassSurface,
                borderColor: roleAccent.border,
              },
            ]}
          >
            <Text style={[styles.pillText, { color: roleAccent.color }]} numberOfLines={1}>
              {pillText}
            </Text>
          </View>
        ) : null}

        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.textSecondary }]} numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}
      </Animated.View>

      {Array.isArray(metrics) && metrics.length > 0 && (
        <Animated.View
          style={[
            styles.metricsRow,
            !reduceMotion && {
              opacity: enterOpacity,
              transform: [{ translateY: tilesRise }],
            },
          ]}
        >
          {metrics.map((m, idx) => (
            <GlassMetricCard
              key={m.label || String(idx)}
              borderRadius={20}
              padding={12}
              style={styles.metricTile}
            >
              <AnimatedMetricText
                value={String(m.value)}
                style={[styles.metricValue, { color: m.color || colors.textPrimary }]}
                adjustsFontSizeToFit
                numberOfLines={1}
              />
              <Text style={[styles.metricLabel, { color: colors.textMuted }]} numberOfLines={1}>
                {m.label}
              </Text>
            </GlassMetricCard>
          ))}
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 18,
  },
  heroCenter: {
    alignItems: 'center',
    paddingTop: 6,
    marginBottom: 18,
  },
  avatarHalo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 1.5,
  },
  emblemCircle: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
    textAlign: 'center',
    marginBottom: 8,
  },
  pillBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 9999,
    borderWidth: 1,
    marginBottom: 6,
    maxWidth: '92%',
  },
  pillText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 2,
    paddingHorizontal: 16,
    lineHeight: 17,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'stretch',
  },
  metricTile: {
    flex: 1,
    minHeight: 82,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.4,
    textAlign: 'center',
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    marginTop: 4,
    textAlign: 'center',
  },
});
