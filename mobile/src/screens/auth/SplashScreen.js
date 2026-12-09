import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  Easing,
  StatusBar,
  Dimensions,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../theme/ThemeContext';
import { useReduceMotion } from '../../hooks/useReduceMotion';
import { localAssets } from '../../constants/mockData';
import { storageService } from '../../services/storageService';

const { width } = Dimensions.get('window');
const VALID_ROLES = ['student', 'faculty_teacher', 'class_tutor', 'mentor', 'admin', 'faculty'];

export default function SplashScreen({ navigation }) {
  const hookNav = useNavigation();
  const nav = navigation || hookNav;
  const insets = useSafeAreaInsets();
  const { isDark, colors } = useTheme();
  const reduceMotion = useReduceMotion();
  const { login, setIsInitialLaunch } = useApp();

  const hasNavigatedRef = useRef(false);
  const isMountedRef = useRef(true);

  const [containerOpacity] = useState(() => new Animated.Value(1));
  const [logoOpacity] = useState(() => new Animated.Value(0));
  const [logoScale] = useState(() => new Animated.Value(0.84));
  const [ring1Scale] = useState(() => new Animated.Value(0.9));
  const [ring1Opacity] = useState(() => new Animated.Value(0));
  const [ring2Scale] = useState(() => new Animated.Value(0.85));
  const [ring2Opacity] = useState(() => new Animated.Value(0));
  const [contentOpacity] = useState(() => new Animated.Value(0));
  const [contentTranslateY] = useState(() => new Animated.Value(14));
  const [badgeOpacity] = useState(() => new Animated.Value(0));

  const handleProceed = async () => {
    if (hasNavigatedRef.current) return;
    hasNavigatedRef.current = true;

    let session = null;
    try {
      session = await Promise.race([
        storageService.getSession(),
        new Promise((resolve) => setTimeout(() => resolve(null), 1500)),
      ]);
    } catch (_e) {
      session = null;
    }

    if (!isMountedRef.current) return;

    const hasValidRole = Boolean(
      session?.token && session?.role && VALID_ROLES.includes(session.role)
    );

    if (hasValidRole) {
      login(session);
      return;
    }

    if (session && (session.token || session.role) && !hasValidRole) {
      storageService.clearSession().catch(() => {});
    }

    if (nav?.replace) {
      nav.replace('Login');
    } else if (nav?.navigate) {
      nav.navigate('Login');
    }

    if (setIsInitialLaunch) {
      setTimeout(() => {
        if (isMountedRef.current) setIsInitialLaunch(false);
      }, 0);
    }
  };

  useEffect(() => {
    if (reduceMotion) {
      logoOpacity.setValue(1);
      logoScale.setValue(1);
      contentOpacity.setValue(1);
      contentTranslateY.setValue(0);
      badgeOpacity.setValue(1);

      const navigationTimer = setTimeout(() => {
        handleProceed();
      }, 950);
      return () => {
        isMountedRef.current = false;
        clearTimeout(navigationTimer);
      };
    }

    const phase1 = Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 650,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(logoScale, {
        toValue: 1,
        duration: 750,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 700,
        delay: 300,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(contentTranslateY, {
        toValue: 0,
        duration: 700,
        delay: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(badgeOpacity, {
        toValue: 1,
        duration: 600,
        delay: 450,
        useNativeDriver: true,
      }),
    ]);

    const pulseRing1 = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(ring1Scale, {
            toValue: 1.32,
            duration: 1600,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(ring1Opacity, {
              toValue: 0.48,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(ring1Opacity, {
              toValue: 0,
              duration: 1100,
              useNativeDriver: true,
            }),
          ]),
        ]),
        Animated.timing(ring1Scale, {
          toValue: 0.9,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    const pulseRing2 = Animated.loop(
      Animated.sequence([
        Animated.delay(400),
        Animated.parallel([
          Animated.timing(ring2Scale, {
            toValue: 1.55,
            duration: 1800,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(ring2Opacity, {
              toValue: 0.35,
              duration: 600,
              useNativeDriver: true,
            }),
            Animated.timing(ring2Opacity, {
              toValue: 0,
              duration: 1200,
              useNativeDriver: true,
            }),
          ]),
        ]),
        Animated.timing(ring2Scale, {
          toValue: 0.85,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    phase1.start();
    pulseRing1.start();
    pulseRing2.start();

    const navigationTimer = setTimeout(() => {
      handleProceed();
    }, 1800);

    return () => {
      isMountedRef.current = false;
      if (navigationTimer) clearTimeout(navigationTimer);
      phase1.stop();
      pulseRing1.stop();
      pulseRing2.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Pressable style={styles.container} onPress={handleProceed}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />

      <Animated.View
        style={[
          styles.contentWrapper,
          {
            opacity: containerOpacity,
            paddingTop: insets.top > 0 ? insets.top + 16 : 24,
            paddingBottom: insets.bottom > 0 ? insets.bottom + 16 : 24,
          },
        ]}
      >


        <View style={styles.centerStage}>
          <Animated.View
            style={[
              styles.haloRing,
              styles.haloRing2,
              {
                borderColor: colors.glassBorderHero || colors.glassBorder,
                opacity: ring2Opacity,
                transform: [{ scale: ring2Scale }],
              },
            ]}
          />

          <Animated.View
            style={[
              styles.haloRing,
              styles.haloRing1,
              {
                borderColor: colors.accentGoldBorder,
                opacity: ring1Opacity,
                transform: [{ scale: ring1Scale }],
              },
            ]}
          />

          <View style={[styles.radianceDisc, { backgroundColor: colors.accentGoldBg }]} />

          <Animated.View
            style={[
              styles.logoContainer,
              {
                opacity: logoOpacity,
                transform: [{ scale: logoScale }],
              },
            ]}
          >
            <View
              style={[
                styles.logoDisc,
                {
                  backgroundColor: colors.glassSurfaceElevated,
                  borderColor: colors.accentGoldBorder,
                },
              ]}
            >
              <Image
                source={localAssets.lumosLogo}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
          </Animated.View>

          <Animated.View
            style={[
              styles.brandTextBox,
              {
                opacity: contentOpacity,
                transform: [{ translateY: contentTranslateY }],
              },
            ]}
          >
            <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>LUMOS</Text>

            <View style={styles.subTitleRow}>
              <View style={[styles.goldLine, { backgroundColor: colors.accentGold }]} />
              <Text style={[styles.subTitleText, { color: colors.accentGoldText }]}>
                ACADEMIC PORTAL
              </Text>
              <View style={[styles.goldLine, { backgroundColor: colors.accentGold }]} />
            </View>
          </Animated.View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent', justifyContent: 'center', alignItems: 'center' },
  contentWrapper: { flex: 1, width: '100%', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24 },
  topAuthority: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 9999, borderWidth: 1 },
  pulsingDotWrap: { marginRight: 8 },
  pulsingDot: { width: 6, height: 6, borderRadius: 3 },
  authorityText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  authorityDivider: { width: 3, height: 3, borderRadius: 1.5, marginHorizontal: 8 },
  nbaText: { fontSize: 9.5, fontWeight: '700', letterSpacing: 0.5 },
  centerStage: { alignItems: 'center', justifyContent: 'center', width: '100%' },
  haloRing: { position: 'absolute', borderRadius: 200, borderWidth: 1.5 },
  haloRing1: { width: 170, height: 170 },
  haloRing2: { width: 220, height: 220 },
  radianceDisc: { position: 'absolute', width: 140, height: 140, borderRadius: 70 },
  logoContainer: { alignItems: 'center', justifyContent: 'center', marginBottom: 26 },
  logoDisc: {
    width: 104,
    height: 104,
    borderRadius: 52,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: { width: 66, height: 66 },
  brandTextBox: { alignItems: 'center' },
  brandTitle: { fontSize: 34, fontWeight: '900', letterSpacing: 4, marginBottom: 6 },
  subTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  goldLine: { width: 24, height: 1.5 },
  subTitleText: { fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  taglineText: { fontSize: 12.5, textAlign: 'center', maxWidth: width * 0.78, lineHeight: 18 },
  bottomFooter: { alignItems: 'center', gap: 6 },
  nodeBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 13, paddingVertical: 6, borderRadius: 9999, borderWidth: 1 },
  nodeBadgeText: { fontSize: 11, fontWeight: '600', letterSpacing: 0.3 },
  kernelVersion: { fontSize: 10, fontWeight: '500' },
});
