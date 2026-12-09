import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import CustomButton from './CustomButton';
import { useTheme } from '../theme/ThemeContext';
import { useRoleAccent } from '../hooks/useRoleAccent';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_DURATIONS, MOTION_EASING } from '../theme/motion';

/**
 * Smart Celestial Glass Empty State explaining why a view has no records
 * and offering a contextual next action without fabricating fake content.
 */
export default function EmptyStateCard({
  icon = 'sparkles-outline',
  title = 'Nothing to display here',
  description,
  message,
  actionLabel,
  onAction,
  style,
}) {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent();
  const reduceMotion = useReduceMotion();
  const [fadeAnim] = useState(() => new Animated.Value(reduceMotion ? 1 : 0));
  const [riseAnim] = useState(() => new Animated.Value(reduceMotion ? 0 : 8));
  const animRef = useRef(null);

  useEffect(() => {
    animRef.current?.stop?.();
    if (reduceMotion) {
      fadeAnim.setValue(1);
      riseAnim.setValue(0);
      return undefined;
    }
    const anim = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: MOTION_DURATIONS.standard,
        easing: MOTION_EASING.standard,
        useNativeDriver: true,
      }),
      Animated.timing(riseAnim, {
        toValue: 0,
        duration: MOTION_DURATIONS.standard,
        easing: MOTION_EASING.standard,
        useNativeDriver: true,
      }),
    ]);
    animRef.current = anim;
    anim.start();
    return () => anim.stop();
  }, [reduceMotion, fadeAnim, riseAnim]);

  const resolvedDesc = description || message || 'No matching entries were found for the current filter.';

  return (
    <Animated.View
      style={!reduceMotion ? { opacity: fadeAnim, transform: [{ translateY: riseAnim }] } : undefined}
    >
      <GlassCard variant="list" borderRadius={22} padding={22} style={[styles.card, style]}>
        <View style={styles.inner}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: roleAccent.bg, borderColor: roleAccent.border },
            ]}
          >
            <Ionicons name={icon} size={26} color={roleAccent.color} />
          </View>
          <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
          <Text style={[styles.desc, { color: colors.textSecondary }]}>{resolvedDesc}</Text>

          {actionLabel && onAction ? (
            <CustomButton
              title={actionLabel}
              variant="secondary"
              size="sm"
              onPress={onAction}
              style={styles.btn}
            />
          ) : null}
        </View>
      </GlassCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
  },
  inner: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 5,
  },
  desc: {
    fontSize: 12.5,
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 280,
  },
  btn: {
    marginTop: 14,
  },
});
