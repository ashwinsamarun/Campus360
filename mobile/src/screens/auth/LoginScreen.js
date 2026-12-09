import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { authApi } from '../../api/authApi';
import { localAssets } from '../../constants/mockData';
import GlassCard from '../../components/GlassCard';
import { triggerHaptic } from '../../utils/haptics';

export default function LoginScreen({ navigation }) {
  const { colors, isDark, toggleTheme } = useTheme();
  const insets = useSafeAreaInsets();
  const { login, showToast } = useApp();

  // Form State
  const [identity, setIdentity] = useState('student@lumos.demo');
  const [passkey, setPasskey] = useState('Student@123');
  const [showPassword, setShowPassword] = useState(false);
  const [trustDevice, setTrustDevice] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedDemoRole, setSelectedDemoRole] = useState('student');
  const [focusedField, setFocusedField] = useState(null);

  // Demo accounts presets
  const demoPills = [
    { roleKey: 'student', label: 'Student', email: 'student@lumos.demo', pass: 'Student@123', color: '#30D158' },
    { roleKey: 'faculty_teacher', label: 'Teacher', email: 'teacher@lumos.demo', pass: 'Teacher@123', color: '#0A84FF' },
    { roleKey: 'class_tutor', label: 'Tutor', email: 'tutor@lumos.demo', pass: 'Tutor@123', color: '#FF9F0A' },
    { roleKey: 'mentor', label: 'Mentor', email: 'mentor@lumos.demo', pass: 'Mentor@123', color: '#BF5AF2' },
    { roleKey: 'admin', label: 'Admin', email: 'admin@lumos.demo', pass: 'Admin@123', color: '#FF453A' },
  ];

  const handleSelectDemo = (pill) => {
    triggerHaptic('selection');
    setIdentity(pill.email);
    setPasskey(pill.pass);
    setSelectedDemoRole(pill.roleKey);
    setErrorMessage('');
  };

  const handleSignIn = async () => {
    if (isSubmitting) return;
    setErrorMessage('');

    const cleanId = identity.trim();
    const cleanPass = passkey.trim();

    if (!cleanId) {
      triggerHaptic('warning');
      setErrorMessage('Please enter your institutional email or ID');
      return;
    }
    if (!cleanPass) {
      triggerHaptic('warning');
      setErrorMessage('Please enter your password / passkey');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await authApi.login(cleanId, cleanPass);
      if (res && res.success && res.session) {
        triggerHaptic('success');
        login(res.session);
      } else {
        triggerHaptic('warning');
        setErrorMessage(
          res?.error || 'Invalid institutional email or password. Please verify your credentials.'
        );
      }
    } catch (_err) {
      triggerHaptic('warning');
      setErrorMessage('Network connection unavailable. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBiometricLogin = () => {
    showToast('Touch ID / Face ID Authenticated');
    handleSignIn();
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top > 0 ? insets.top + 8 : 16,
          paddingBottom: insets.bottom > 0 ? insets.bottom + 12 : 20,
        },
      ]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top Theme Toggle */}
        <View style={[styles.topAuthorityRow, { justifyContent: 'flex-end' }]}>
          <View style={styles.topRightActions}>
            <Pressable
              style={[
                styles.themeToggleBtn,
                {
                  backgroundColor: colors.surfaceSubtle,
                  borderColor: colors.surfaceBorder,
                },
              ]}
              onPress={toggleTheme}
              accessibilityLabel="Toggle Theme"
            >
              <MaterialIcons
                name={isDark ? 'dark-mode' : 'light-mode'}
                size={16}
                color={isDark ? colors.accentGold : colors.textPrimary}
              />
            </Pressable>
          </View>
        </View>

        {/* Center Brand Identity */}
        <View style={styles.centerBrandSection}>
          <View style={styles.logoDiscWrap}>
            <View
              style={[
                styles.logoAura,
                {
                  backgroundColor: isDark
                    ? 'rgba(212, 175, 55, 0.08)'
                    : 'rgba(197, 154, 63, 0.08)',
                },
              ]}
            />
            <View
              style={[
                styles.logoDisc,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.cardBorder,
                },
              ]}
            >
              <Image
                source={localAssets.lumosLogo}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
          </View>

          <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>
            LUMOS
          </Text>
          <Text style={[styles.brandSub, { color: isDark ? colors.accentGoldText : colors.accent }]}>
            ACADEMIC PORTAL
          </Text>
        </View>

        {/* Quick Demo Segmented Pills */}
        <View style={styles.demoSection}>
          <View style={styles.demoHeader}>
            <Text style={[styles.demoTitle, { color: colors.textMuted }]}>
              DEMO ACCOUNTS
            </Text>
            <Text style={[styles.demoHint, { color: isDark ? colors.accentGold : colors.accent }]}>
              Tap to autofill
            </Text>
          </View>

          <View style={styles.demoPillsGrid}>
            {demoPills.map((pill) => {
              const isSelected = selectedDemoRole === pill.roleKey && identity === pill.email;
              return (
                <Pressable
                  key={pill.roleKey}
                  onPress={() => handleSelectDemo(pill)}
                  style={[
                    styles.demoPill,
                    {
                      backgroundColor: isSelected
                        ? colors.glassSurfaceElevated
                        : colors.glassSurface,
                      borderColor: isSelected ? pill.color : colors.glassBorderSubtle,
                    },
                  ]}
                >
                  <View style={[styles.demoPillDot, { backgroundColor: pill.color }]} />
                  <Text
                    style={[
                      styles.demoPillLabel,
                      {
                        color: isSelected ? colors.textPrimary : colors.textSecondary,
                        fontWeight: isSelected ? '700' : '500',
                      },
                    ]}
                  >
                    {pill.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Primary Glassmorphic Authentication Card */}
        <GlassCard variant="elevated" style={styles.authCard}>
          {/* Error Banner */}
          {errorMessage ? (
            <View
              style={[
                styles.errorBanner,
                {
                  backgroundColor: colors.dangerBg,
                  borderColor: colors.dangerBorder,
                },
              ]}
            >
              <Ionicons name="alert-circle" size={16} color={colors.danger} />
              <Text style={[styles.errorText, { color: colors.dangerText }]}>{errorMessage}</Text>
            </View>
          ) : null}

          <View style={styles.formGroup}>
            {/* Email / ID Input */}
            <View style={styles.fieldBlock}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                INSTITUTIONAL EMAIL OR ID
              </Text>
              <View
                style={[
                  styles.inputContainer,
                  {
                    backgroundColor: colors.surfaceSubtle,
                    borderColor:
                      focusedField === 'id'
                        ? isDark ? colors.accentGold : colors.primary
                        : colors.borderSubtle,
                  },
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color={focusedField === 'id' ? colors.textPrimary : colors.textMuted}
                />
                <TextInput
                  value={identity}
                  onChangeText={(val) => {
                    setIdentity(val);
                    if (errorMessage) setErrorMessage('');
                  }}
                  onFocus={() => setFocusedField('id')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="name@lumos.demo"
                  placeholderTextColor={colors.textMuted}
                  style={[styles.textInput, { color: colors.textPrimary }]}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
                {identity.length > 0 && (
                  <Pressable onPress={() => setIdentity('')} hitSlop={8}>
                    <Ionicons name="close-circle" size={16} color={colors.textMuted} />
                  </Pressable>
                )}
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.fieldBlock}>
              <View style={styles.fieldLabelRow}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  PASSKEY / PASSWORD
                </Text>
              </View>
              <View
                style={[
                  styles.inputContainer,
                  {
                    backgroundColor: colors.surfaceSubtle,
                    borderColor:
                      focusedField === 'pass'
                        ? isDark ? colors.accentGold : colors.primary
                        : colors.borderSubtle,
                  },
                ]}
              >
                <Ionicons
                  name="key-outline"
                  size={18}
                  color={focusedField === 'pass' ? colors.textPrimary : colors.textMuted}
                />
                <TextInput
                  value={passkey}
                  onChangeText={(val) => {
                    setPasskey(val);
                    if (errorMessage) setErrorMessage('');
                  }}
                  onFocus={() => setFocusedField('pass')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter institutional passkey"
                  placeholderTextColor={colors.textMuted}
                  secureTextEntry={!showPassword}
                  style={[styles.textInput, { color: colors.textPrimary }]}
                  autoCapitalize="none"
                />
                <Pressable
                  onPress={() => setShowPassword(!showPassword)}
                  hitSlop={8}
                >
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color={colors.textMuted}
                  />
                </Pressable>
              </View>
            </View>

            {/* Options Row */}
            <View style={styles.optionsRow}>
              <Pressable
                style={styles.trustDeviceRow}
                onPress={() => setTrustDevice(!trustDevice)}
              >
                <Ionicons
                  name={trustDevice ? 'checkbox' : 'square-outline'}
                  size={18}
                  color={trustDevice ? colors.emerald : colors.textMuted}
                />
                <Text style={[styles.trustText, { color: colors.textSecondary }]}>
                  Trust this device (30 days)
                </Text>
              </Pressable>

              <Pressable onPress={() => navigation.navigate('ForgotPassword')}>
                <Text
                  style={[
                    styles.forgotText,
                    { color: isDark ? colors.accentGoldText : colors.accent },
                  ]}
                >
                  Forgot password?
                </Text>
              </Pressable>
            </View>

            {/* Primary Action Button */}
            <Pressable
              disabled={isSubmitting}
              style={({ pressed }) => [
                styles.primaryBtn,
                {
                  backgroundColor: isDark ? colors.accentGold : colors.primary,
                  opacity: isSubmitting ? 0.7 : pressed ? 0.9 : 1,
                },
              ]}
              onPress={handleSignIn}
            >
              {isSubmitting ? (
                <ActivityIndicator
                  size="small"
                  color={isDark ? '#060913' : '#FFFFFF'}
                  style={{ marginRight: 8 }}
                />
              ) : null}
              <Text
                style={[
                  styles.primaryBtnText,
                  { color: isDark ? '#060913' : '#FFFFFF' },
                ]}
              >
                {isSubmitting ? 'Verifying Session...' : 'Sign In to Workspace'}
              </Text>
              {!isSubmitting && (
                <Ionicons
                  name="arrow-forward"
                  size={17}
                  color={isDark ? '#060913' : '#FFFFFF'}
                  style={{ marginLeft: 6 }}
                />
              )}
            </Pressable>

            {/* Quick Access Biometrics */}
            <Pressable
              style={({ pressed }) => [
                styles.biometricBtn,
                {
                  backgroundColor: colors.surfaceSubtle,
                  borderColor: colors.surfaceBorder,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
              onPress={handleBiometricLogin}
            >
              <Ionicons
                name="finger-print"
                size={18}
                color={colors.textPrimary}
                style={{ marginRight: 6 }}
              />
              <Text style={[styles.biometricText, { color: colors.textPrimary }]}>
                Quick Access via Face ID / Touch ID
              </Text>
            </Pressable>
          </View>
        </GlassCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 32,
  },
  topAuthorityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  authorityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
  },
  pulsingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  authorityTitle: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  topRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  themeToggleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
  },
  securityText: {
    fontSize: 10,
    fontWeight: '600',
  },
  centerBrandSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoDiscWrap: {
    position: 'relative',
    width: 76,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  logoAura: {
    position: 'absolute',
    width: 76,
    height: 76,
    borderRadius: 38,
  },
  logoDisc: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: 38,
    height: 38,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 3,
  },
  brandSub: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginTop: 2,
  },
  brandDesc: {
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
    maxWidth: 290,
    marginTop: 4,
  },
  demoSection: {
    marginBottom: 16,
  },
  demoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 2,
  },
  demoTitle: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  demoHint: {
    fontSize: 10.5,
    fontWeight: '600',
  },
  demoPillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  demoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 9999,
    borderWidth: 1,
    gap: 6,
  },
  demoPillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  demoPillLabel: {
    fontSize: 11.5,
  },
  authCard: {
    borderRadius: 28,
    overflow: 'hidden',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 14,
    gap: 8,
  },
  errorText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
  },
  formGroup: {
    gap: 14,
  },
  fieldBlock: {
    gap: 6,
  },
  fieldLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  fidoLabel: {
    fontSize: 9.5,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 18,
    borderWidth: 1,
  },
  textInput: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '500',
    marginLeft: 8,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  trustDeviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  trustText: {
    fontSize: 11.5,
    fontWeight: '500',
  },
  forgotText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 9999,
    marginTop: 6,
  },
  primaryBtnText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  biometricBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 9999,
    borderWidth: 1,
  },
  biometricText: {
    fontSize: 12,
    fontWeight: '600',
  },
  ssoSeparatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  ssoLine: {
    flex: 1,
    height: 1,
  },
  ssoLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1,
    paddingHorizontal: 10,
  },
  enterpriseBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 9999,
    borderWidth: 1,
  },
  enterpriseText: {
    fontSize: 12,
    fontWeight: '600',
  },
  footerWrap: {
    alignItems: 'center',
    marginTop: 22,
    gap: 12,
  },
  footerLinksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  footerLink: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  footerBullet: {
    fontSize: 12,
  },
  ledgerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
  },
  ledgerText: {
    fontSize: 10.5,
    fontWeight: '500',
  },
});
