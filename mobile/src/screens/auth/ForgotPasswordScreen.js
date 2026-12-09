import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import { authApi } from '../../api/authApi';
import { validateEmail } from '../../utils/validators';
import AppHeader from '../../components/AppHeader';
import GlassCard from '../../components/GlassCard';
import InputField from '../../components/InputField';
import CustomButton from '../../components/CustomButton';

export default function ForgotPasswordScreen({ navigation }) {
  const { colors } = useTheme();
  const { showToast } = useApp();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async () => {
    const validation = validateEmail(email);
    if (!validation.isValid) {
      setError(validation.message);
      return;
    }
    setError('');
    setLoading(true);

    try {
      await authApi.requestPasswordReset(email);
      setIsSubmitted(true);
      showToast('Recovery link sent to institutional mailbox');
    } catch (_e) {
      setError('Unable to dispatch reset link. Check your network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Reset Passkey"
        showBack={true}
        hideProfile={true}
        navigation={navigation}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.iconWrap,
            { backgroundColor: colors.accentGoldBg, borderColor: colors.accentGoldBorder },
          ]}
        >
          <Ionicons name="key-outline" size={34} color={colors.accentGold} />
        </View>

        <Text style={[styles.title, { color: colors.textPrimary }]}>
          Password Recovery
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Enter your institutional email address to receive a password reset link.
        </Text>

        {!isSubmitted ? (
          <GlassCard variant="elevated" borderRadius={24} padding={20} style={styles.formCard}>
            <InputField
              label="Academic Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="e.g. student@lumos.edu"
              icon={<Ionicons name="mail-outline" size={18} color={colors.textMuted} />}
              keyboardType="email-address"
              autoCapitalize="none"
              error={error}
            />

            <CustomButton
              title="Dispatch Recovery Link"
              variant="gold"
              onPress={handleSubmit}
              loading={loading}
              size="lg"
              style={{ marginTop: 8 }}
            />
          </GlassCard>
        ) : (
          <GlassCard variant="elevated" borderRadius={24} padding={22} style={styles.successCard}>
            <View style={styles.successInner}>
              <Ionicons name="checkmark-circle" size={44} color={colors.emerald} />
              <Text style={[styles.successTitle, { color: colors.textPrimary }]}>
                Token Dispatched!
              </Text>
              <Text style={[styles.successDesc, { color: colors.textSecondary }]}>
                Please check your academic inbox at{' '}
                <Text style={{ fontWeight: '700', color: colors.textPrimary }}>{email}</Text>.
                Follow the link to reset your passkey.
              </Text>

              <CustomButton
                title="Return to Sign In"
                variant="secondary"
                size="md"
                onPress={() => navigation.navigate('Login')}
                style={{ marginTop: 18, width: '100%' }}
              />
            </View>
          </GlassCard>
        )}

        <View style={styles.footnote}>
          <Ionicons name="shield-checkmark-outline" size={16} color={colors.textMuted} />
          <Text style={[styles.footnoteText, { color: colors.textMuted }]}>
            Lumos Account Recovery
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  content: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 40, alignItems: 'center' },
  iconWrap: { width: 76, height: 76, borderRadius: 38, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  title: { fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 13, textAlign: 'center', lineHeight: 19, maxWidth: 310, marginBottom: 24 },
  formCard: { width: '100%' },
  successCard: { width: '100%', marginVertical: 12 },
  successInner: { alignItems: 'center' },
  successTitle: { fontSize: 17, fontWeight: '700', marginTop: 10, marginBottom: 6 },
  successDesc: { fontSize: 13, textAlign: 'center', lineHeight: 18 },
  footnote: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 32 },
  footnoteText: { fontSize: 11, fontWeight: '600' },
});
