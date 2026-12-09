import React, { useEffect, useRef, useState } from 'react';
import { Modal, View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_DURATIONS, MOTION_EASING, MOTION_SPRINGS } from '../theme/motion';
import { triggerHaptic } from '../utils/haptics';

/**
 * Theme-aware animated confirmation dialog for signing out or critical confirmations.
 * Renders direct full-width equal-flex Pressable action pills for consistent text contrast
 * and layout across iOS & Android in both Dark and Light Celestial Glass themes.
 */
export default function GlassConfirmDialog({
  visible,
  onCancel,
  onConfirm,
  title = 'Sign Out of Lumos?',
  message = 'Your active session will end and you will be returned to the sign-in screen.',
  confirmLabel = 'Sign Out',
  cancelLabel = 'Cancel',
  icon = 'log-out-outline',
  tone = 'danger',
}) {
  const { isDark, colors } = useTheme();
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
  const [scaleAnim] = useState(() => new Animated.Value(boolVisible ? 1 : 0.92));
  const [slideAnim] = useState(() => new Animated.Value(boolVisible ? 0 : 14));
  const animRef = useRef(null);

  useEffect(() => {
    animRef.current?.stop?.();
    if (boolVisible) {
      triggerHaptic('warning');
      if (reduceMotion) {
        fadeAnim.setValue(1);
        scaleAnim.setValue(1);
        slideAnim.setValue(0);
        return undefined;
      }

      fadeAnim.setValue(0);
      scaleAnim.setValue(0.92);
      slideAnim.setValue(14);
      const anim = Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: MOTION_DURATIONS.quick,
          easing: MOTION_EASING.standard,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          ...MOTION_SPRINGS.sheetOpen,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: MOTION_DURATIONS.standard,
          easing: MOTION_EASING.standard,
          useNativeDriver: true,
        }),
      ]);
      animRef.current = anim;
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
          duration: 150,
          easing: MOTION_EASING.exit,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.94,
          duration: 150,
          easing: MOTION_EASING.exit,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 10,
          duration: 150,
          easing: MOTION_EASING.exit,
          useNativeDriver: true,
        }),
      ]);
      animRef.current = anim;
      anim.start(({ finished }) => {
        if (finished) setExiting(false);
      });
      return () => anim.stop();
    }
    return undefined;
  }, [boolVisible, exiting, reduceMotion, fadeAnim, scaleAnim, slideAnim]);

  const iconTint = tone === 'warning' ? colors.amber : colors.danger;
  const iconBg = tone === 'warning' ? colors.warningBg : colors.dangerBg;
  const iconBorder = tone === 'warning' ? colors.warningBorder : colors.dangerBorder;

  const dialogBg = isDark ? '#0D1529' : '#F8FBFF';
  const dialogBorder = isDark ? 'rgba(130, 190, 255, 0.36)' : 'rgba(148, 163, 184, 0.36)';
  const cancelBg = isDark ? 'rgba(186, 214, 255, 0.12)' : 'rgba(15, 23, 42, 0.07)';
  const cancelBorder = isDark ? 'rgba(186, 214, 255, 0.28)' : 'rgba(15, 23, 42, 0.16)';
  const confirmBg = tone === 'warning' ? colors.amber : '#DC2626';
  const confirmBorder = tone === 'warning' ? colors.warningBorder : 'rgba(248, 113, 113, 0.45)';

  return (
    <Modal
      visible={Boolean(rendered)}
      transparent
      animationType="none"
      onRequestClose={onCancel}
      statusBarTranslucent
    >
      <Animated.View
        style={[
          styles.backdrop,
          {
            opacity: fadeAnim,
            backgroundColor: isDark ? 'rgba(4, 7, 18, 0.80)' : 'rgba(15, 23, 42, 0.50)',
          },
        ]}
      >
        <Pressable
          style={StyleSheet.absoluteFillObject}
          onPress={() => {
            triggerHaptic('selection');
            onCancel?.();
          }}
          accessibilityLabel="Dismiss confirmation dialog"
        />

        <Animated.View
          style={[
            styles.dialogWrap,
            !reduceMotion && {
              transform: [{ scale: scaleAnim }, { translateY: slideAnim }],
            },
          ]}
        >
          <View
            style={[
              styles.dialogCard,
              {
                backgroundColor: dialogBg,
                borderColor: dialogBorder,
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

            <View style={styles.contentCenter}>
              <View
                style={[
                  styles.iconBadge,
                  { backgroundColor: iconBg, borderColor: iconBorder },
                ]}
              >
                <Ionicons name={icon} size={26} color={iconTint} />
              </View>

              <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
              <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
            </View>

            <View style={styles.actionsRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={cancelLabel}
                onPress={() => {
                  triggerHaptic('selection');
                  onCancel?.();
                }}
                style={({ pressed }) => [
                  styles.pillBtn,
                  {
                    backgroundColor: cancelBg,
                    borderColor: cancelBorder,
                    opacity: pressed ? 0.78 : 1,
                  },
                ]}
              >
                <Text style={[styles.pillBtnText, { color: colors.textPrimary }]} numberOfLines={1}>
                  {cancelLabel}
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel={confirmLabel}
                onPress={() => {
                  triggerHaptic('success');
                  onConfirm?.();
                }}
                style={({ pressed }) => [
                  styles.pillBtn,
                  {
                    backgroundColor: confirmBg,
                    borderColor: confirmBorder,
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
              >
                <Text style={[styles.pillBtnText, { color: '#FFFFFF' }]} numberOfLines={1}>
                  {confirmLabel}
                </Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  dialogWrap: {
    width: '100%',
    maxWidth: 344,
  },
  dialogCard: {
    borderRadius: 26,
    borderWidth: 1,
    padding: 22,
    overflow: 'hidden',
    position: 'relative',
  },
  topRim: {
    position: 'absolute',
    top: 0,
    left: 24,
    right: 24,
    height: 1,
    opacity: 0.85,
  },
  contentCenter: {
    alignItems: 'center',
    marginBottom: 22,
  },
  iconBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    width: '100%',
    fontSize: 18.5,
    fontWeight: '800',
    letterSpacing: -0.3,
    textAlign: 'center',
    marginBottom: 8,
  },
  message: {
    width: '100%',
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  pillBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: 9999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtnText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
    textAlign: 'center',
  },
});
