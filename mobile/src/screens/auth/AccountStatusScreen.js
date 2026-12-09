import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import AppHeader from '../../components/AppHeader';
import GlassCard from '../../components/GlassCard';
import CustomButton from '../../components/CustomButton';

export default function AccountStatusScreen({ navigation }) {
  const { colors } = useTheme();
  const { showToast } = useApp();

  return (
    <View style={styles.container}>
      <AppHeader
        title="Account Status"
        showBack={true}
        hideProfile={true}
        navigation={navigation}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.centerBox}>
          <View
            style={[
              styles.statusIconWrap,
              { backgroundColor: colors.accentGoldBg, borderColor: colors.accentGoldBorder },
            ]}
          >
            <Ionicons name="shield-checkmark-outline" size={40} color={colors.accentGold} />
          </View>

          <View style={[styles.badge, { backgroundColor: colors.successBg }]}>
            <Text style={[styles.badgeText, { color: colors.emerald }]}>ENROLLMENT VERIFIED</Text>
          </View>

          <Text style={[styles.mainTitle, { color: colors.textPrimary }]}>
            Account Access Active
          </Text>

          <Text style={[styles.desc, { color: colors.textSecondary }]}>
            Your Lumos academic account is active with standard role and course access.
          </Text>

          <GlassCard variant="elevated" borderRadius={24} padding={18} style={styles.detailsCard}>
            <View style={styles.row}>
              <Text style={[styles.label, { color: colors.textMuted }]}>Academic Term</Text>
              <Text style={[styles.value, { color: colors.textPrimary }]}>2024–26</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />
            <View style={styles.row}>
              <Text style={[styles.label, { color: colors.textMuted }]}>Portal Status</Text>
              <Text style={[styles.value, { color: colors.textPrimary }]}>Active</Text>
            </View>
            <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />
            <View style={styles.row}>
              <Text style={[styles.label, { color: colors.textMuted }]}>Verification</Text>
              <Text style={[styles.value, { color: colors.emerald }]}>Verified</Text>
            </View>
          </GlassCard>
        </View>

        <View style={styles.actions}>
          <CustomButton
            title="Proceed to Sign In"
            variant="gold"
            size="lg"
            onPress={() => navigation.navigate('Login')}
          />

          <CustomButton
            title="Contact ICT Helpdesk"
            variant="secondary"
            size="md"
            icon={<Ionicons name="headset-outline" size={16} color={colors.textPrimary} />}
            onPress={() => showToast('Helpdesk inquiry ticket created: #HD-4091')}
            style={{ marginTop: 10 }}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32, justifyContent: 'space-between' },
  centerBox: { alignItems: 'center', paddingVertical: 12 },
  statusIconWrap: { width: 84, height: 84, borderRadius: 42, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 9999, marginBottom: 10 },
  badgeText: { fontSize: 10.5, fontWeight: '800', letterSpacing: 0.4 },
  mainTitle: { fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  desc: { fontSize: 13, textAlign: 'center', lineHeight: 19, maxWidth: 310, marginBottom: 22 },
  detailsCard: { width: '100%' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  divider: { height: 1 },
  label: { fontSize: 12, fontWeight: '600' },
  value: { fontSize: 13, fontWeight: '700' },
  actions: { gap: 4, marginTop: 20 },
});
