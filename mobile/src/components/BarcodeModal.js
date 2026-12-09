import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Pressable, Animated } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { MaterialIcons } from '@expo/vector-icons';
import GlassCard from './GlassCard';
import CustomButton from './CustomButton';
import { useTheme } from '../theme/ThemeContext';
import { useApp } from '../context/AppContext';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { useRoleAccent } from '../hooks/useRoleAccent';
import { MOTION_DURATIONS, MOTION_EASING, MOTION_SPRINGS } from '../theme/motion';
import { triggerHaptic } from '../utils/haptics';

export default function BarcodeModal() {
  const { isDark, colors } = useTheme();
  const { activeModal, setActiveModal, student } = useApp();
  const roleAccent = useRoleAccent();
  const reduceMotion = useReduceMotion();

  const isVisible = activeModal === 'barcode';
  const [prevVisible, setPrevVisible] = useState(isVisible);
  const [exiting, setExiting] = useState(false);

  if (isVisible !== prevVisible) {
    setPrevVisible(isVisible);
    setExiting(!isVisible && prevVisible);
  }

  const rendered = isVisible || exiting;
  const [fadeAnim] = useState(() => new Animated.Value(isVisible ? 1 : 0));
  const [scaleAnim] = useState(() => new Animated.Value(isVisible ? 1 : 0.94));
  const animRef = useRef(null);

  useEffect(() => {
    animRef.current?.stop?.();
    if (isVisible) {
      triggerHaptic('selection');
      if (reduceMotion) {
        fadeAnim.setValue(1);
        scaleAnim.setValue(1);
        return undefined;
      }
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.94);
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
          toValue: 0.95,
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
  }, [isVisible, exiting, reduceMotion, fadeAnim, scaleAnim]);

  const handleClose = () => {
    triggerHaptic('selection');
    setActiveModal(null);
  };

  // Barcode line pattern
  const bars = [
    { x: 0, w: 4 }, { x: 8, w: 2 }, { x: 14, w: 6 }, { x: 24, w: 2 },
    { x: 30, w: 4 }, { x: 38, w: 8 }, { x: 50, w: 2 }, { x: 56, w: 6 },
    { x: 66, w: 4 }, { x: 74, w: 2 }, { x: 80, w: 6 }, { x: 90, w: 4 },
    { x: 98, w: 8 }, { x: 110, w: 2 }, { x: 116, w: 4 }, { x: 124, w: 2 },
    { x: 130, w: 8 }, { x: 142, w: 4 }, { x: 150, w: 6 }, { x: 160, w: 2 },
    { x: 166, w: 4 }, { x: 174, w: 8 }, { x: 186, w: 2 }, { x: 192, w: 4 },
    { x: 200, w: 6 }, { x: 210, w: 2 }, { x: 216, w: 4 }, { x: 224, w: 8 },
    { x: 236, w: 2 }, { x: 242, w: 6 }, { x: 252, w: 4 }, { x: 260, w: 6 },
    { x: 270, w: 4 },
  ];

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
            backgroundColor: isDark ? 'rgba(4, 7, 16, 0.72)' : 'rgba(15, 23, 42, 0.45)',
          },
        ]}
      >
        <Pressable
          style={StyleSheet.absoluteFillObject}
          onPress={handleClose}
          accessibilityLabel="Close campus pass modal"
        />

        <Animated.View
          style={[
            styles.dialog,
            !reduceMotion && { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <GlassCard variant="hero" borderRadius={26} padding={22}>
            {/* Top Bar */}
            <View style={styles.header}>
              <Text style={[styles.title, { color: roleAccent.color }]}>
                CAMPUS GATE & TURNSTILE PASS
              </Text>
              <TouchableOpacity
                style={[
                  styles.closeBtn,
                  { backgroundColor: colors.surfaceSubtle, borderColor: colors.glassBorderSubtle },
                ]}
                onPress={handleClose}
                accessibilityRole="button"
                accessibilityLabel="Close pass"
              >
                <MaterialIcons name="close" size={16} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* High-Contrast Optical Scan Barcode Surface */}
            <View style={styles.barcodeBox}>
              <Svg width="100%" height={74} viewBox="0 0 280 80">
                {bars.map((b, i) => (
                  <Rect key={i} x={b.x} y={0} width={b.w} height={80} fill="#0F172A" />
                ))}
              </Svg>
              <Text style={styles.codeText}>* {student.gateToken} *</Text>
            </View>

            {/* Metadata */}
            <View
              style={[
                styles.metaBox,
                { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
              ]}
            >
              <View style={styles.metaRow}>
                <Text style={[styles.metaLabel, { color: colors.textMuted }]}>Scholar:</Text>
                <Text style={[styles.metaVal, { color: colors.textPrimary }]}>{student.name}</Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={[styles.metaLabel, { color: colors.textMuted }]}>Validity:</Text>
                <Text style={[styles.metaVal, { color: colors.emerald, fontWeight: '700' }]}>
                  {student.gateAccessValid}
                </Text>
              </View>
              <View style={styles.metaRow}>
                <Text style={[styles.metaLabel, { color: colors.textMuted }]}>Gate Access:</Text>
                <Text style={[styles.metaVal, { color: colors.textPrimary }]}>
                  Valley Campus & Central Library
                </Text>
              </View>
            </View>

            <CustomButton
              title="Done"
              variant="primary"
              onPress={handleClose}
            />
          </GlassCard>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  dialog: {
    width: '100%',
    maxWidth: 360,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barcodeBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(226, 232, 240, 0.9)',
  },
  codeText: {
    fontFamily: 'monospace',
    fontWeight: '700',
    fontSize: 13,
    color: '#0F172A',
    letterSpacing: 3,
    marginTop: 10,
  },
  metaBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    gap: 8,
    marginBottom: 18,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: 11.5,
    fontWeight: '500',
  },
  metaVal: {
    fontSize: 12,
    fontWeight: '600',
  },
});
