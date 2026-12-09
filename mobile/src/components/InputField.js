import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

export default function InputField({
  label,
  value,
  onChangeText,
  placeholder,
  icon = null,
  secureTextEntry = false,
  error = '',
  badge = null,
  keyboardType = 'default',
  autoCapitalize = 'none',
  style,
  editable = true,
}) {
  const { colors, isDark } = useTheme();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, style]}>
      {/* Label and Badge Row */}
      {(label || badge) && (
        <View style={styles.labelRow}>
          {label && (
            <Text style={[styles.label, { color: colors.textPrimary }]}>
              {label}
            </Text>
          )}
          {badge && <View style={styles.badgeWrap}>{badge}</View>}
        </View>
      )}

      {/* Input Box */}
      <View
        style={[
          styles.inputWrap,
          {
            backgroundColor: isDark ? 'rgba(14, 21, 38, 0.56)' : 'rgba(255, 255, 255, 0.72)',
            borderColor: error
              ? colors.danger
              : isFocused
              ? (isDark ? colors.accentGold : colors.accent)
              : colors.cardBorder,
          },
        ]}
      >
        {icon && <View style={styles.iconBox}>{icon}</View>}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          editable={editable}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={[styles.input, { color: colors.textPrimary }]}
        />
        {secureTextEntry && (
          <Pressable
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={styles.eyeBtn}
            hitSlop={8}
          >
            <Ionicons
              name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={18}
              color={colors.textMuted}
            />
          </Pressable>
        )}
      </View>

      {/* Error Message */}
      {error ? (
        <Text style={[styles.errorText, { color: colors.danger }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  badgeWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1.2,
    paddingHorizontal: 14,
    minHeight: 48,
  },
  iconBox: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '500',
    paddingVertical: 10,
  },
  eyeBtn: {
    padding: 4,
  },
  errorText: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
    marginLeft: 2,
  },
});
