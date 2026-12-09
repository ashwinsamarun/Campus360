import React, { useEffect, useRef, useState } from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator, View, Animated } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_SPRINGS } from '../theme/motion';
import { triggerHaptic } from '../utils/haptics';

export default function CustomButton({
  title,
  onPress,
  variant = 'primary', // 'primary' | 'secondary' | 'gold' | 'outline' | 'danger' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon = null,
  rightIcon = null,
  loading = false,
  disabled = false,
  disableHaptics = false,
  style,
  textStyle,
}) {
  const { colors, isDark } = useTheme();
  const reduceMotion = useReduceMotion();
  const [scaleAnim] = useState(() => new Animated.Value(1));
  const animRef = useRef(null);

  useEffect(() => {
    return () => animRef.current?.stop?.();
  }, []);

  const isDisabled = disabled || loading;

  const handlePressIn = () => {
    if (isDisabled || reduceMotion) return;
    animRef.current?.stop?.();
    const anim = Animated.spring(scaleAnim, {
      toValue: 0.968,
      ...MOTION_SPRINGS.pressIn,
    });
    animRef.current = anim;
    anim.start();
  };

  const handlePressOut = () => {
    if (reduceMotion) return;
    animRef.current?.stop?.();
    const anim = Animated.spring(scaleAnim, {
      toValue: 1,
      ...MOTION_SPRINGS.pressOut,
    });
    animRef.current = anim;
    anim.start();
  };

  let btnBg = colors.primary;
  let textColor = colors.onPrimary || '#FFFFFF';
  let borderColor = 'transparent';
  let borderWidth = 0;

  if (variant === 'gold') {
    btnBg = isDark ? colors.accentGold : colors.primary;
    textColor = isDark ? '#060913' : '#FFFFFF';
  } else if (variant === 'secondary') {
    btnBg = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.06)';
    textColor = colors.textPrimary;
    borderColor = isDark ? colors.glassBorderSubtle : colors.borderSubtle;
    borderWidth = 1;
  } else if (variant === 'outline') {
    btnBg = 'transparent';
    textColor = colors.primary;
    borderColor = isDark ? colors.glassBorder : colors.borderSubtle;
    borderWidth = 1.25;
  } else if (variant === 'danger') {
    btnBg = '#DC2626';
    textColor = '#FFFFFF';
  } else if (variant === 'ghost') {
    btnBg = 'transparent';
    textColor = colors.textPrimary;
  }

  const flatStyle = StyleSheet.flatten(style) || {};
  const {
    flex,
    flexGrow,
    flexShrink,
    flexBasis,
    width,
    minWidth,
    maxWidth,
    alignSelf,
    margin,
    marginTop,
    marginBottom,
    marginLeft,
    marginRight,
    marginHorizontal,
    marginVertical,
    ...pressableStyle
  } = flatStyle;

  const outerLayoutStyle = {
    ...(flex !== undefined ? { flex } : {}),
    ...(flexGrow !== undefined ? { flexGrow } : {}),
    ...(flexShrink !== undefined ? { flexShrink } : {}),
    ...(flexBasis !== undefined ? { flexBasis } : {}),
    ...(width !== undefined ? { width } : {}),
    ...(minWidth !== undefined ? { minWidth } : {}),
    ...(maxWidth !== undefined ? { maxWidth } : {}),
    ...(alignSelf !== undefined ? { alignSelf } : {}),
    ...(margin !== undefined ? { margin } : {}),
    ...(marginTop !== undefined ? { marginTop } : {}),
    ...(marginBottom !== undefined ? { marginBottom } : {}),
    ...(marginLeft !== undefined ? { marginLeft } : {}),
    ...(marginRight !== undefined ? { marginRight } : {}),
    ...(marginHorizontal !== undefined ? { marginHorizontal } : {}),
    ...(marginVertical !== undefined ? { marginVertical } : {}),
  };

  const paddingV = size === 'sm' ? 9 : size === 'lg' ? 16 : 13;
  const paddingH = size === 'sm' ? 14 : size === 'lg' ? 26 : 18;
  const minHeight = size === 'sm' ? 38 : size === 'lg' ? 52 : 46;
  const fontSize = size === 'sm' ? 12 : size === 'lg' ? 15 : 13.5;

  return (
    <Animated.View
      style={[
        outerLayoutStyle,
        !reduceMotion && { transform: [{ scale: scaleAnim }] },
      ]}
    >
      <Pressable
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: btnBg,
            borderColor,
            borderWidth,
            minHeight,
            paddingVertical: paddingV,
            paddingHorizontal: paddingH,
            borderRadius: 9999,
            opacity: isDisabled ? 0.5 : pressed ? 0.9 : 1,
          },
          flex !== undefined || width !== undefined ? styles.fullWidth : null,
          pressableStyle,
        ]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={(e) => {
          if (isDisabled) return;
          if (!disableHaptics) triggerHaptic('selection');
          onPress?.(e);
        }}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityState={{ disabled: isDisabled, busy: Boolean(loading) }}
      >
        {loading ? (
          <ActivityIndicator size="small" color={textColor} />
        ) : (
          <View style={styles.contentRow}>
            {icon && <View style={styles.leftIcon}>{icon}</View>}
            <Text
              style={[
                styles.text,
                { color: textColor, fontSize },
                textStyle,
              ]}
            >
              {title}
            </Text>
            {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leftIcon: {
    marginRight: 8,
  },
  rightIcon: {
    marginLeft: 8,
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
