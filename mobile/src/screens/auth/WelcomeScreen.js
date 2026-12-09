import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { localAssets } from '../../constants/mockData';
import GlassCard from '../../components/GlassCard';
import CustomButton from '../../components/CustomButton';

export default function WelcomeScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const { login } = useApp();

  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: 'Academic Progress Hub',
      desc: 'Real-time SGPA trajectory tracking, curriculum roadmap, and degree credit summary.',
      icon: 'school-outline',
      badge: 'Academic Overview',
    },
    {
      title: 'Quorum & Attendance Radar',
      desc: 'What-If margin simulator, recovery calculator, and instant institutional duty leave filings.',
      icon: 'pie-chart-outline',
      badge: 'Condonation Safe Guard',
    },
    {
      title: '360° Faculty Mentorship',
      desc: 'Direct consultation booking with assigned academic mentors, remedial clinics, and progress plans.',
      icon: 'people-outline',
      badge: 'Faculty Advisory Desk',
    },
  ];

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top > 0 ? insets.top + 16 : 24,
          paddingBottom: insets.bottom > 0 ? insets.bottom + 16 : 24,
        },
      ]}
    >
      <View style={styles.topHeader}>
        <View
          style={[
            styles.logoDisc,
            { backgroundColor: colors.glassSurfaceElevated, borderColor: colors.accentGoldBorder },
          ]}
        >
          <Image source={localAssets.lumosLogo} style={styles.logoImage} resizeMode="contain" />
        </View>
        <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>LUMOS</Text>
        <Text style={[styles.brandSubtitle, { color: colors.accentGoldText }]}>
          STUDENT ACADEMIC INTELLIGENCE
        </Text>
      </View>

      <GlassCard variant="elevated" borderRadius={28} padding={24} style={styles.slideCard}>
        <View style={styles.slideCenter}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: colors.accentGoldBg, borderColor: colors.accentGoldBorder },
            ]}
          >
            <Ionicons name={slides[activeSlide].icon} size={34} color={colors.accentGold} />
          </View>

          <View style={[styles.badgePill, { backgroundColor: colors.accentGoldBg }]}>
            <Text style={[styles.badgePillText, { color: colors.accentGoldText }]}>
              {slides[activeSlide].badge}
            </Text>
          </View>

          <Text style={[styles.slideTitle, { color: colors.textPrimary }]}>
            {slides[activeSlide].title}
          </Text>

          <Text style={[styles.slideDesc, { color: colors.textSecondary }]}>
            {slides[activeSlide].desc}
          </Text>

          <View style={styles.dotsRow}>
            {slides.map((_, idx) => (
              <Pressable
                key={idx}
                onPress={() => setActiveSlide(idx)}
                style={[
                  styles.dot,
                  {
                    backgroundColor:
                      idx === activeSlide
                        ? (isDark ? colors.accentGold : colors.primary)
                        : colors.glassBorderSubtle,
                    width: idx === activeSlide ? 24 : 8,
                  },
                ]}
              />
            ))}
          </View>
        </View>
      </GlassCard>

      <View style={styles.actionsWrap}>
        <CustomButton
          title="Sign In to Institutional Workspace"
          variant="gold"
          size="lg"
          rightIcon={
            <Ionicons
              name="arrow-forward"
              size={18}
              color={isDark ? '#060913' : '#FFFFFF'}
            />
          }
          onPress={() => navigation.navigate('Login')}
        />

        <CustomButton
          title="Direct Campus Sandbox (Demo)"
          variant="secondary"
          size="md"
          icon={<Ionicons name="flash-outline" size={16} color={colors.textPrimary} />}
          onPress={() => login('student')}
          style={{ marginTop: 10 }}
        />

        <View style={styles.helpRow}>
          <Pressable onPress={() => navigation.navigate('AccountStatus')}>
            <Text style={[styles.helpText, { color: colors.textSecondary }]}>
              Check Account Activation Status
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent', paddingHorizontal: 20, justifyContent: 'space-between' },
  topHeader: { alignItems: 'center', marginTop: 10 },
  logoDisc: { width: 66, height: 66, borderRadius: 33, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  logoImage: { width: 42, height: 42 },
  brandTitle: { fontSize: 28, fontWeight: '900', letterSpacing: 4 },
  brandSubtitle: { fontSize: 10.5, fontWeight: '800', letterSpacing: 1.5, marginTop: 3 },
  slideCard: {},
  slideCenter: { alignItems: 'center' },
  iconCircle: { width: 74, height: 74, borderRadius: 37, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  badgePill: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 9999, marginBottom: 10 },
  badgePillText: { fontSize: 10.5, fontWeight: '800', textTransform: 'uppercase' },
  slideTitle: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  slideDesc: { fontSize: 13, textAlign: 'center', lineHeight: 19, marginBottom: 20 },
  dotsRow: { flexDirection: 'row', gap: 6 },
  dot: { height: 6, borderRadius: 3 },
  actionsWrap: { gap: 4 },
  helpRow: { alignItems: 'center', marginTop: 12 },
  helpText: { fontSize: 12, fontWeight: '600', textDecorationLine: 'underline' },
});
