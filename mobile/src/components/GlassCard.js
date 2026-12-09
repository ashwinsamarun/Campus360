import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Pressable, Platform, Animated } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_SPRINGS } from '../theme/motion';
import { triggerHaptic } from '../utils/haptics';

/**
 * Hybrid Celestial Glass container adapting opacity, border luminosity,
 * corner radius, and blur by visual hierarchy variant:
 * - 'hero' / 'elevated': Stronger frosted hero cards
 * - 'metric' / 'info' / 'progress' / 'action' / 'default': Medium glass cards
 * - 'list' / 'subtle' / 'translucent': Subtle secondary list rows
 * - 'alert': Semantic tinted surface (uses `tone`: 'danger' | 'warning' | 'success' | 'info')
 * - 'champagne': Warm champagne-rimmed accent card
 */
export default function GlassCard({
  children,
  style,
  onPress,
  intensity,
  variant = 'default',
  tone = 'info',
  borderRadius,
  padding,
  noHighlight = false,
  disableHaptics = false,
  accessibilityLabel,
  accessibilityRole,
  ...props
}) {
  const { isDark, colors, radii, shadows } = useTheme();
  const reduceMotion = useReduceMotion();
  const isInteractive = typeof onPress === 'function';
  const [pressAnim] = useState(() => (isInteractive ? new Animated.Value(0) : null));
  const runningAnimRef = useRef(null);

  useEffect(() => {
    return () => {
      runningAnimRef.current?.stop?.();
    };
  }, []);

  const variantIntensity =
    variant === 'hero' || variant === 'elevated'
      ? isDark ? 30 : 34
      : variant === 'list' || variant === 'subtle' || variant === 'translucent'
      ? isDark ? 14 : 20
      : isDark ? 22 : 28;
  const blurAmount = intensity !== undefined ? intensity : variantIntensity;

  const flatStyle = StyleSheet.flatten(style) || {};
  const {
    backgroundColor: overrideBg,
    borderColor: overrideBorder,
    borderRadius: styleRadius,
    padding: stylePadding,
    paddingHorizontal: stylePaddingH,
    paddingVertical: stylePaddingV,
    justifyContent: styleJustify,
    alignItems: styleAlign,
    flex: styleFlex,
    flexBasis: styleFlexBasis,
    flexGrow: styleFlexGrow,
    flexShrink: styleFlexShrink,
    width: styleWidth,
    minWidth: styleMinWidth,
    maxWidth: styleMaxWidth,
    alignSelf: styleAlignSelf,
    margin: styleMargin,
    marginTop: styleMarginTop,
    marginBottom: styleMarginBottom,
    marginLeft: styleMarginLeft,
    marginRight: styleMarginRight,
    marginHorizontal: styleMarginHorizontal,
    marginVertical: styleMarginVertical,
    ...boxStyle
  } = flatStyle;

  const wrapperLayoutStyle = {
    ...(styleFlex !== undefined ? { flex: styleFlex } : {}),
    ...(styleFlexBasis !== undefined ? { flexBasis: styleFlexBasis } : {}),
    ...(styleFlexGrow !== undefined ? { flexGrow: styleFlexGrow } : {}),
    ...(styleFlexShrink !== undefined ? { flexShrink: styleFlexShrink } : {}),
    ...(styleWidth !== undefined ? { width: styleWidth } : {}),
    ...(styleMinWidth !== undefined ? { minWidth: styleMinWidth } : {}),
    ...(styleMaxWidth !== undefined ? { maxWidth: styleMaxWidth } : {}),
    ...(styleAlignSelf !== undefined ? { alignSelf: styleAlignSelf } : {}),
    ...(styleMargin !== undefined ? { margin: styleMargin } : {}),
    ...(styleMarginTop !== undefined ? { marginTop: styleMarginTop } : {}),
    ...(styleMarginBottom !== undefined ? { marginBottom: styleMarginBottom } : {}),
    ...(styleMarginLeft !== undefined ? { marginLeft: styleMarginLeft } : {}),
    ...(styleMarginRight !== undefined ? { marginRight: styleMarginRight } : {}),
    ...(styleMarginHorizontal !== undefined ? { marginHorizontal: styleMarginHorizontal } : {}),
    ...(styleMarginVertical !== undefined ? { marginVertical: styleMarginVertical } : {}),
  };

  const outerStyle = { ...wrapperLayoutStyle, ...boxStyle };

  const defaultRadius =
    variant === 'hero' || variant === 'elevated'
      ? 26
      : variant === 'list' || variant === 'subtle'
      ? 20
      : radii.card || 22;

  const cardRadius =
    borderRadius !== undefined
      ? borderRadius
      : styleRadius !== undefined
      ? styleRadius
      : defaultRadius;

  const defaultPadding =
    variant === 'hero'
      ? 20
      : variant === 'list'
      ? 14
      : variant === 'action'
      ? 14
      : 18;

  const cardPadding =
    padding !== undefined
      ? padding
      : stylePadding !== undefined
      ? stylePadding
      : defaultPadding;

  const getAlertColors = () => {
    if (tone === 'danger') return { bg: colors.dangerBg, border: colors.dangerBorder };
    if (tone === 'warning') return { bg: colors.warningBg, border: colors.warningBorder };
    if (tone === 'success') return { bg: colors.successBg, border: colors.successBorder };
    return { bg: colors.accentMuted, border: colors.glassBorderHero || colors.glassBorder };
  };

  const getBorderColor = () => {
    if (overrideBorder) return overrideBorder;
    if (variant === 'alert') return getAlertColors().border;
    if (variant === 'hero') return colors.glassBorderHero || colors.glassBorder;
    if (variant === 'champagne') return colors.accentGoldBorder;
    if (variant === 'elevated' || variant === 'metric' || variant === 'action') return colors.glassBorder;
    if (variant === 'list' || variant === 'subtle') return colors.glassBorderSubtle;
    return colors.cardBorder || colors.glassBorder;
  };

  const getBackgroundColor = () => {
    if (overrideBg) return overrideBg;
    if (variant === 'alert') return getAlertColors().bg;
    if (variant === 'hero') return colors.glassHero || colors.glassSurfaceHero;
    if (variant === 'elevated') return colors.glassSurfaceElevated;
    if (variant === 'metric' || variant === 'info' || variant === 'progress' || variant === 'action') {
      return colors.glassMedium || colors.glassSurface;
    }
    if (variant === 'list' || variant === 'subtle') {
      return colors.glassSubtle || colors.surfaceSecondary;
    }
    if (variant === 'translucent') {
      return isDark ? 'rgba(11, 18, 36, 0.44)' : 'rgba(255, 255, 255, 0.56)';
    }
    if (variant === 'champagne') {
      return isDark ? 'rgba(26, 28, 44, 0.66)' : 'rgba(255, 252, 245, 0.80)';
    }
    return colors.glassSurface;
  };

  const fillsOuter = Boolean(
    outerStyle.flex !== undefined ||
      outerStyle.minHeight !== undefined ||
      outerStyle.height !== undefined
  );

  const sheenColors =
    variant === 'champagne'
      ? isDark
        ? ['rgba(212, 175, 55, 0.14)', 'rgba(255, 255, 255, 0.02)', 'rgba(212, 175, 55, 0.06)']
        : ['rgba(255, 255, 255, 0.60)', 'rgba(212, 175, 55, 0.06)', 'rgba(255, 255, 255, 0.30)']
      : colors.glassSheen;

  const variantPressTarget =
    variant === 'action' || variant === 'metric'
      ? 0.972
      : variant === 'hero' || variant === 'elevated'
      ? 0.988
      : 0.982;

  const handlePressIn = () => {
    if (!isInteractive || reduceMotion || !pressAnim) return;
    runningAnimRef.current?.stop?.();
    const anim = Animated.spring(pressAnim, {
      toValue: 1,
      ...MOTION_SPRINGS.pressIn,
    });
    runningAnimRef.current = anim;
    anim.start();
  };

  const handlePressOut = () => {
    if (!isInteractive || reduceMotion || !pressAnim) return;
    runningAnimRef.current?.stop?.();
    const anim = Animated.spring(pressAnim, {
      toValue: 0,
      ...MOTION_SPRINGS.pressOut,
    });
    runningAnimRef.current = anim;
    anim.start();
  };

  const handlePress = (e) => {
    if (!disableHaptics) triggerHaptic('selection');
    onPress?.(e);
  };

  const highlightOpacity =
    isInteractive && !reduceMotion && pressAnim
      ? pressAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.85, 1],
        })
      : 0.85;

  const pressScale =
    isInteractive && !reduceMotion && pressAnim
      ? pressAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [1, variantPressTarget],
        })
      : 1;

  const content = (
    <View
      style={[
        styles.innerContent,
        fillsOuter && styles.fillFlex,
        {
          borderColor: getBorderColor(),
          backgroundColor: getBackgroundColor(),
          borderRadius: cardRadius,
          padding: cardPadding,
          ...(stylePaddingH !== undefined ? { paddingHorizontal: stylePaddingH } : {}),
          ...(stylePaddingV !== undefined ? { paddingVertical: stylePaddingV } : {}),
          ...(styleJustify !== undefined ? { justifyContent: styleJustify } : {}),
          ...(styleAlign !== undefined ? { alignItems: styleAlign } : {}),
        },
      ]}
    >
      {!noHighlight && (
        <LinearGradient
          pointerEvents="none"
          colors={sheenColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFillObject, { borderRadius: cardRadius }]}
        />
      )}

      {!noHighlight && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.glassHighlight,
            {
              opacity: highlightOpacity,
              backgroundColor:
                variant === 'champagne' ? colors.accentGoldBorder : colors.glassHighlight,
            },
          ]}
        />
      )}

      {children}
    </View>
  );

  const shadowStyle =
    variant === 'elevated' || variant === 'hero' ? shadows.elevatedCard : shadows.soft;

  const body = (
    <View style={[styles.container, shadowStyle, { borderRadius: cardRadius }, outerStyle]}>
      {Platform.OS === 'ios' ? (
        <BlurView
          intensity={blurAmount}
          tint={isDark ? 'systemThinMaterialDark' : 'systemThinMaterialLight'}
          style={[styles.blurWrapper, fillsOuter && styles.fillFlex, { borderRadius: cardRadius }]}
        >
          {content}
        </BlurView>
      ) : (
        content
      )}
    </View>
  );

  if (isInteractive) {
    return (
      <Animated.View
        style={[
          wrapperLayoutStyle,
          !reduceMotion && { transform: [{ scale: pressScale }] },
        ]}
      >
        <Pressable
          onPress={handlePress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          accessibilityRole={accessibilityRole || 'button'}
          accessibilityLabel={accessibilityLabel}
          style={({ pressed }) => [
            fillsOuter && styles.fillFlex,
            pressed && { opacity: 0.94 },
          ]}
          {...props}
        >
          {Platform.OS === 'ios' ? (
            <View
              style={[
                styles.container,
                shadowStyle,
                { borderRadius: cardRadius },
                boxStyle,
                fillsOuter && styles.fillFlex,
              ]}
            >
              <BlurView
                intensity={blurAmount}
                tint={isDark ? 'systemThinMaterialDark' : 'systemThinMaterialLight'}
                style={[
                  styles.blurWrapper,
                  fillsOuter && styles.fillFlex,
                  { borderRadius: cardRadius },
                ]}
              >
                {content}
              </BlurView>
            </View>
          ) : (
            <View
              style={[
                styles.container,
                shadowStyle,
                { borderRadius: cardRadius },
                boxStyle,
                fillsOuter && styles.fillFlex,
              ]}
            >
              {content}
            </View>
          )}
        </Pressable>
      </Animated.View>
    );
  }

  return body;
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  fillFlex: {
    flex: 1,
  },
  blurWrapper: {
    overflow: 'hidden',
  },
  innerContent: {
    borderWidth: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  glassHighlight: {
    position: 'absolute',
    top: 0,
    left: 16,
    right: 16,
    height: 1,
    opacity: 0.85,
  },
});
