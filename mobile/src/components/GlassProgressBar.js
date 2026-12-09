import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_DURATIONS, MOTION_EASING } from '../theme/motion';

/**
 * Primary academic & attendance visualization bar.
 * Supports both (percentage, valueText) and (value, max, suffix, showValue) prop styles.
 * Animates fill strictly on the native driver via translateX without resetting to 0 on revisits.
 */
export default function GlassProgressBar({
  label,
  valueText,
  percentage,
  value,
  max = 100,
  suffix = '%',
  showValue = true,
  color,
  height = 8,
  thresholdPct,
  subtitle,
  style,
}) {
  const { isDark, colors } = useTheme();
  const reduceMotion = useReduceMotion();
  const [trackWidth, setTrackWidth] = useState(0);

  const numericPct =
    percentage !== undefined && percentage !== null
      ? Number(percentage)
      : max > 0
      ? ((Number(value) || 0) / Number(max)) * 100
      : 0;
  const clamped = Math.max(0, Math.min(100, Number.isFinite(numericPct) ? numericPct : 0));

  const [translateXAnim] = useState(() => new Animated.Value(0));
  const hasInitializedRef = useRef(false);
  const animRef = useRef(null);

  useEffect(() => {
    if (trackWidth <= 0) return;
    const targetOffset = -trackWidth * (1 - clamped / 100);
    animRef.current?.stop?.();

    if (reduceMotion || !hasInitializedRef.current) {
      translateXAnim.setValue(targetOffset);
      hasInitializedRef.current = true;
      return;
    }

    const anim = Animated.timing(translateXAnim, {
      toValue: targetOffset,
      duration: MOTION_DURATIONS.progress,
      easing: MOTION_EASING.standard,
      useNativeDriver: true,
    });
    animRef.current = anim;
    anim.start();
    return () => anim.stop();
  }, [clamped, trackWidth, reduceMotion, translateXAnim]);

  const resolvedColor =
    color ||
    (clamped >= 80
      ? colors.emerald
      : clamped >= 75
      ? colors.amber
      : colors.danger);

  const computedDisplayValue =
    valueText !== undefined
      ? valueText
      : value !== undefined && max !== 100
      ? `${value}${suffix}`
      : `${Number.isInteger(clamped) ? clamped : clamped.toFixed(1)}${suffix}`;

  return (
    <View
      style={[styles.wrapper, style]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label ? `${label} ${computedDisplayValue}` : undefined}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped) }}
    >
      {(label || (showValue && computedDisplayValue)) && (
        <View style={styles.labelRow}>
          {label ? (
            <Text style={[styles.label, { color: colors.textPrimary }]} numberOfLines={1}>
              {label}
            </Text>
          ) : (
            <View />
          )}
          {showValue && (
            <Text style={[styles.valueText, { color: resolvedColor }]}>
              {computedDisplayValue}
            </Text>
          )}
        </View>
      )}

      <View
        onLayout={(e) => {
          const w = e?.nativeEvent?.layout?.width || 0;
          if (w > 0 && Math.abs(w - trackWidth) > 1) {
            setTrackWidth(w);
          }
        }}
        style={[
          styles.track,
          {
            height,
            borderRadius: height / 2,
            backgroundColor: colors.glassBorderSubtle,
          },
        ]}
      >
        {trackWidth > 0 ? (
          <Animated.View
            style={[
              styles.fillNative,
              {
                backgroundColor: resolvedColor,
                borderRadius: height / 2,
                transform: [{ translateX: translateXAnim }],
              },
            ]}
          />
        ) : (
          <View
            style={[
              styles.fillFallback,
              {
                width: `${clamped}%`,
                backgroundColor: resolvedColor,
                borderRadius: height / 2,
              },
            ]}
          />
        )}

        {typeof thresholdPct === 'number' && (
          <View
            style={[
              styles.thresholdTick,
              {
                left: `${Math.max(0, Math.min(100, thresholdPct))}%`,
                backgroundColor: isDark
                  ? 'rgba(248, 250, 252, 0.55)'
                  : 'rgba(15, 23, 42, 0.45)',
              },
            ]}
          />
        )}
      </View>

      {subtitle ? (
        <Text style={[styles.subtitle, { color: colors.textMuted }]} numberOfLines={1}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
    gap: 8,
  },
  label: {
    fontSize: 12.5,
    fontWeight: '600',
    flex: 1,
  },
  valueText: {
    fontSize: 12,
    fontWeight: '700',
  },
  track: {
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
  },
  fillNative: {
    width: '100%',
    height: '100%',
  },
  fillFallback: {
    height: '100%',
  },
  thresholdTick: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1.5,
    opacity: 0.9,
  },
  subtitle: {
    fontSize: 11,
    marginTop: 4,
  },
});
