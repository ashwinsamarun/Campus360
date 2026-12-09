import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  ScrollView,
  PanResponder,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_DURATIONS, MOTION_EASING, MOTION_SPRINGS } from '../theme/motion';
import { triggerHaptic } from '../utils/haptics';

/**
 * Reusable Celestial Glass Bottom Sheet.
 * Handles smooth backdrop fade, spring slide-up entrance, smooth downward exit,
 * drag-to-dismiss handle gesture, Android back button (onRequestClose),
 * safe-area bottom inset, and reduced-motion accessibility.
 */
export default function GlassBottomSheet({
  visible,
  onClose,
  title,
  subtitle,
  badgeText,
  badgeColor,
  maxHeight = '86%',
  scrollable = true,
  children,
}) {
  const { isDark, colors } = useTheme();
  const insets = useSafeAreaInsets();
  const reduceMotion = useReduceMotion();
  const boolVisible = Boolean(visible);
  const [prevVisible, setPrevVisible] = useState(boolVisible);
  const [exiting, setExiting] = useState(false);

  if (boolVisible !== prevVisible) {
    setPrevVisible(boolVisible);
    setExiting(!boolVisible && prevVisible);
  }

  const rendered = boolVisible || exiting;
  const [fadeAnim] = useState(() => new Animated.Value(boolVisible ? 1 : 0));
  const [slideAnim] = useState(() => new Animated.Value(boolVisible ? 0 : 48));
  const activeAnimRef = useRef(null);

  const runCloseAnimation = useCallback(
    (callback) => {
      activeAnimRef.current?.stop?.();
      if (reduceMotion) {
        fadeAnim.setValue(0);
        slideAnim.setValue(48);
        setExiting(false);
        callback?.();
        return;
      }

      const anim = Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: MOTION_DURATIONS.sheetExit,
          easing: MOTION_EASING.exit,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 64,
          duration: MOTION_DURATIONS.sheetExit,
          easing: MOTION_EASING.exit,
          useNativeDriver: true,
        }),
      ]);
      activeAnimRef.current = anim;
      anim.start(({ finished }) => {
        if (finished) {
          setExiting(false);
          callback?.();
        }
      });
    },
    [reduceMotion, fadeAnim, slideAnim]
  );

  useEffect(() => {
    activeAnimRef.current?.stop?.();
    if (boolVisible) {
      triggerHaptic('selection');
      if (reduceMotion) {
        fadeAnim.setValue(1);
        slideAnim.setValue(0);
        return undefined;
      }

      fadeAnim.setValue(0);
      slideAnim.setValue(48);
      const anim = Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: MOTION_DURATIONS.sheetEnter,
          easing: MOTION_EASING.standard,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          ...MOTION_SPRINGS.sheetOpen,
        }),
      ]);
      activeAnimRef.current = anim;
      anim.start();
      return () => anim.stop();
    }

    if (exiting) {
      if (reduceMotion) {
        const timer = setTimeout(() => setExiting(false), 0);
        return () => clearTimeout(timer);
      }
      const anim = Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: MOTION_DURATIONS.sheetExit,
          easing: MOTION_EASING.exit,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 64,
          duration: MOTION_DURATIONS.sheetExit,
          easing: MOTION_EASING.exit,
          useNativeDriver: true,
        }),
      ]);
      activeAnimRef.current = anim;
      anim.start(({ finished }) => {
        if (finished) setExiting(false);
      });
      return () => anim.stop();
    }
    return undefined;
  }, [boolVisible, exiting, reduceMotion, fadeAnim, slideAnim]);

  const handleClose = useCallback(() => {
    triggerHaptic('selection');
    runCloseAnimation(() => onClose?.());
  }, [runCloseAnimation, onClose]);

  const panHandlers = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_evt, gs) => gs.dy > 8 && Math.abs(gs.dy) > Math.abs(gs.dx),
        onPanResponderMove: (_evt, gs) => {
          if (reduceMotion) return;
          const nextY = gs.dy >= 0 ? gs.dy : Math.max(-10, gs.dy * 0.2);
          slideAnim.setValue(nextY);
        },
        onPanResponderRelease: (_evt, gs) => {
          if (gs.dy > 64 || gs.vy > 0.65) {
            triggerHaptic('selection');
            if (reduceMotion) {
              setExiting(false);
              onClose?.();
              return;
            }
            Animated.parallel([
              Animated.timing(fadeAnim, {
                toValue: 0,
                duration: MOTION_DURATIONS.sheetExit,
                easing: MOTION_EASING.exit,
                useNativeDriver: true,
              }),
              Animated.timing(slideAnim, {
                toValue: 64,
                duration: MOTION_DURATIONS.sheetExit,
                easing: MOTION_EASING.exit,
                useNativeDriver: true,
              }),
            ]).start(({ finished }) => {
              if (finished) {
                setExiting(false);
                onClose?.();
              }
            });
            return;
          }
          if (reduceMotion) {
            slideAnim.setValue(0);
            return;
          }
          Animated.spring(slideAnim, {
            toValue: 0,
            ...MOTION_SPRINGS.sheetOpen,
          }).start();
        },
      }).panHandlers,
    [reduceMotion, fadeAnim, slideAnim, onClose]
  );

  return (
    <Modal
      visible={Boolean(rendered)}
      transparent
      animationType="none"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <Animated.View
        style={[
          styles.backdrop,
          {
            opacity: fadeAnim,
            backgroundColor: isDark ? 'rgba(4, 7, 18, 0.72)' : 'rgba(15, 23, 42, 0.42)',
          },
        ]}
      >
        <Pressable
          style={StyleSheet.absoluteFillObject}
          onPress={handleClose}
          accessibilityLabel="Close bottom sheet"
        />

        <Animated.View
          style={[
            styles.sheet,
            {
              maxHeight,
              paddingBottom: Math.max(insets.bottom, 16) + 12,
              backgroundColor: colors.navBarBg,
              borderColor: colors.glassBorder,
              transform: [{ translateY: reduceMotion ? 0 : slideAnim }],
            },
          ]}
        >
          <LinearGradient
            pointerEvents="none"
            colors={colors.glassSheen}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
          <View
            pointerEvents="none"
            style={[styles.topRim, { backgroundColor: colors.glassHighlight }]}
          />

          <View {...panHandlers}>
            <View style={[styles.handle, { backgroundColor: colors.glassBorder }]} />

            {(title || subtitle) && (
              <View style={styles.header}>
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <View style={styles.titleRow}>
                    {title ? (
                      <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
                    ) : null}
                    {badgeText ? (
                      <View
                        style={[
                          styles.badge,
                          {
                            backgroundColor: badgeColor ? `${badgeColor}22` : colors.accentMuted,
                            borderColor: badgeColor ? `${badgeColor}44` : colors.glassBorderSubtle,
                          },
                        ]}
                      >
                        <Text style={[styles.badgeText, { color: badgeColor || colors.accent }]}>
                          {badgeText}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                  {subtitle ? (
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                      {subtitle}
                    </Text>
                  ) : null}
                </View>

                <Pressable
                  onPress={handleClose}
                  style={({ pressed }) => [
                    styles.closeBtn,
                    {
                      backgroundColor: colors.surfaceSubtle,
                      borderColor: colors.glassBorderSubtle,
                      opacity: pressed ? 0.75 : 1,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Close dialog"
                  hitSlop={8}
                >
                  <Ionicons name="close" size={18} color={colors.textSecondary} />
                </Pressable>
              </View>
            )}
          </View>

          {scrollable ? (
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
              {children}
            </ScrollView>
          ) : (
            children
          )}
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    overflow: 'hidden',
  },
  topRim: {
    position: 'absolute',
    top: 0,
    left: 28,
    right: 28,
    height: 1,
    opacity: 0.75,
  },
  handle: {
    width: 44,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  title: {
    fontSize: 17.5,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 9999,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 9.5,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 3,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: {
    paddingBottom: 12,
  },
});
