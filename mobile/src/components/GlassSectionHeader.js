import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

/**
 * Reusable section title row matching the atmospheric iOS dashboard hierarchy.
 */
export default function GlassSectionHeader({
  title,
  subtitle,
  actionLabel,
  onActionPress,
  style,
}) {
  const { isDark, colors } = useTheme();

  return (
    <View style={[styles.row, style]}>
      <View style={styles.titleBlock}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      {actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          style={({ pressed }) => [
            styles.actionPill,
            {
              backgroundColor: isDark
                ? 'rgba(186, 214, 255, 0.10)'
                : 'rgba(15, 23, 42, 0.05)',
              borderColor: colors.glassBorderSubtle,
              opacity: pressed ? 0.78 : 1,
            },
          ]}
          hitSlop={8}
        >
          <Text
            style={[
              styles.actionText,
              { color: isDark ? colors.accentGoldText : colors.accent },
            ]}
          >
            {actionLabel}
          </Text>
          <Ionicons
            name="chevron-forward"
            size={13}
            color={isDark ? colors.accentGoldText : colors.accent}
            style={{ marginLeft: 3 }}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 11.5,
    marginTop: 2,
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
    borderWidth: 1,
  },
  actionText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
});
