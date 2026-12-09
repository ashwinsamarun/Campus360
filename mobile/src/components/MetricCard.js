import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GlassCard from './GlassCard';
import AnimatedMetricText from './AnimatedMetricText';
import { useTheme } from '../theme/ThemeContext';

export default function MetricCard({
  title,
  value,
  subtitle,
  icon,
  badgeText,
  badgeColor,
  onPress,
  style,
}) {
  const { colors, isDark } = useTheme();

  return (
    <GlassCard
      variant="metric"
      borderRadius={22}
      padding={15}
      onPress={onPress}
      style={[styles.card, style]}
    >
      <View style={styles.topRow}>
        <Text style={[styles.title, { color: colors.textMuted }]} numberOfLines={1}>
          {title}
        </Text>
        {icon && (
          <View
            style={[
              styles.iconWrap,
              {
                backgroundColor: isDark
                  ? 'rgba(186, 214, 255, 0.08)'
                  : 'rgba(15, 23, 42, 0.05)',
              },
            ]}
          >
            {icon}
          </View>
        )}
      </View>

      <AnimatedMetricText
        value={value}
        style={[styles.value, { color: colors.textPrimary }]}
        adjustsFontSizeToFit
      />

      <View style={styles.bottomRow}>
        {subtitle && (
          <Text style={[styles.subtitle, { color: colors.textSecondary }]} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
        {badgeText && (
          <View
            style={[
              styles.badge,
              {
                backgroundColor: badgeColor
                  ? `${badgeColor}20`
                  : colors.accentMuted,
                borderColor: badgeColor ? `${badgeColor}40` : colors.glassBorderSubtle,
              },
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                { color: badgeColor || (isDark ? colors.accentGoldText : colors.accent) },
              ]}
            >
              {badgeText}
            </Text>
          </View>
        )}
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flexShrink: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    flex: 1,
    marginRight: 6,
  },
  iconWrap: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.6,
    marginBottom: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  subtitle: {
    fontSize: 11.5,
    fontWeight: '500',
    flex: 1,
    marginRight: 6,
  },
  badge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 9999,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
});
