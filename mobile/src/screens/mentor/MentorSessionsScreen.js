import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useApp } from '../../context/AppContext';
import useRoleAccent from '../../hooks/useRoleAccent';
import AppHeader from '../../components/AppHeader';
import { GlassListCard } from '../../components/CelestialGlass';
import GlassSectionHeader from '../../components/GlassSectionHeader';
import GlassBottomSheet from '../../components/GlassBottomSheet';
import EmptyStateCard from '../../components/EmptyStateCard';
import CustomButton from '../../components/CustomButton';
import { triggerHaptic } from '../../utils/haptics';

export default function MentorSessionsScreen() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent('mentor');
  const { showToast } = useApp();

  const [modalVisible, setModalVisible] = useState(false);
  const [menteeName, setMenteeName] = useState('Ashwin Varma (RCSS-23-408)');
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [actionItem, setActionItem] = useState('');
  const [notifyTutor, setNotifyTutor] = useState(true);

  const [sessionLogs, setSessionLogs] = useState([
    {
      id: 'log-1',
      mentee: 'Ashwin Varma',
      roll: 'RCSS-23-408',
      date: '14 Oct 2026',
      topic: 'CIA 1 Performance & Elective Specialization Advice',
      notes: 'Demonstrated superior aptitude in Distributed Systems. Recommended IEEE conference presentation.',
      actionItem: 'Submit draft abstract before Nov 15.',
      verified: true,
    },
    {
      id: 'log-2',
      mentee: 'Devika Menon',
      roll: 'RCSS-23-412',
      date: '22 Oct 2026',
      topic: 'Attendance Recovery & Lab Submissions',
      notes: 'Lab attendance at 72.5%. Explained consequences of semester debarment. Directed to compensatory Saturday lab.',
      actionItem: 'Complete 3 pending lab journals before next Monday.',
      verified: true,
    },
    {
      id: 'log-3',
      mentee: 'Farhan Akhtar',
      roll: 'RCSS-23-415',
      date: '05 Oct 2026',
      topic: 'Semester Roadmap & Project Team Formation',
      notes: 'Good academic momentum. Formed capstone group for AI Smart Campus micro-service project.',
      actionItem: 'Submit project charter signed by faculty guide.',
      verified: true,
    },
  ]);

  const handleSaveSession = () => {
    if (!topic || !notes) {
      showToast('Please provide a discussion topic and session notes');
      return;
    }

    const newLog = {
      id: `log-${Date.now()}`,
      mentee: menteeName.split(' (')[0],
      roll: menteeName.includes('(') ? menteeName.split('(')[1].replace(')', '') : 'RCSS-23-408',
      date: 'Today, 04:00 PM',
      topic,
      notes,
      actionItem: actionItem || 'Continue periodic progress check-ins',
      verified: true,
    };

    setSessionLogs([newLog, ...sessionLogs]);
    setTopic('');
    setNotes('');
    setActionItem('');
    setModalVisible(false);
    showToast(
      notifyTutor
        ? 'Session logged and advisory note dispatched to Class Tutor'
        : 'Session logged into proctorial record'
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Mentoring Sessions" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <CustomButton
          title="Log New Mentoring Session"
          variant="primary"
          icon={<Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />}
          onPress={() => setModalVisible(true)}
          style={{ marginBottom: 20 }}
        />

        <GlassSectionHeader
          title="Completed Mentoring Reviews"
          subtitle={`${sessionLogs.length} Verified SIS Records`}
        />

        {sessionLogs.length === 0 ? (
          <EmptyStateCard
            icon="journal-outline"
            title="No Mentoring Logs"
            message="Tap Log New Mentoring Session above to record an academic advising session."
            actionLabel="Log Session"
            onAction={() => setModalVisible(true)}
          />
        ) : (
          <View style={styles.list}>
            {sessionLogs.map((item) => (
              <GlassListCard key={item.id} borderRadius={24} padding={18}>
                <View style={styles.logHeader}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <Text style={[styles.menteeName, { color: colors.textPrimary }]}>
                      {item.mentee}
                    </Text>
                    <Text style={[styles.menteeRoll, { color: colors.textMuted }]}>
                      {item.roll} • {item.date}
                    </Text>
                  </View>
                  <View style={[styles.badgeVerified, { backgroundColor: colors.successBg }]}>
                    <MaterialIcons name="verified" size={14} color={colors.emerald} />
                    <Text style={[styles.badgeVerifiedText, { color: colors.emerald }]}>
                      Logged in SIS
                    </Text>
                  </View>
                </View>

                <View style={[styles.divider, { backgroundColor: colors.glassBorderSubtle }]} />

                <Text style={[styles.topicText, { color: roleAccent.color }]}>
                  {item.topic}
                </Text>

                <Text style={[styles.notesText, { color: colors.textSecondary }]}>{item.notes}</Text>

                {item.actionItem ? (
                  <View
                    style={[
                      styles.actionBox,
                      { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
                    ]}
                  >
                    <Ionicons name="checkbox-outline" size={16} color={roleAccent.color} />
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.actionBoxLabel, { color: colors.textMuted }]}>
                        Agreed Next Steps
                      </Text>
                      <Text style={[styles.actionBoxText, { color: colors.textPrimary }]}>
                        {item.actionItem}
                      </Text>
                    </View>
                  </View>
                ) : null}
              </GlassListCard>
            ))}
          </View>
        )}
      </ScrollView>

      <GlassBottomSheet
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title="Log Mentoring Session"
        subtitle="Record discussion notes & SIS follow-ups"
        scrollable
      >
        <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
          Select Mentee:
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.surfaceSecondary,
              color: colors.textPrimary,
              borderColor: colors.cardBorder,
            },
          ]}
          value={menteeName}
          onChangeText={setMenteeName}
        />

        <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
          Discussion Topic / Focus:
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.surfaceSecondary,
              color: colors.textPrimary,
              borderColor: colors.cardBorder,
            },
          ]}
          placeholder="e.g. Mid-term CIA score analysis & lab deficit"
          placeholderTextColor={colors.textMuted}
          value={topic}
          onChangeText={setTopic}
        />

        <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
          Session Notes & Faculty Observations:
        </Text>
        <TextInput
          style={[
            styles.input,
            styles.textArea,
            {
              backgroundColor: colors.surfaceSecondary,
              color: colors.textPrimary,
              borderColor: colors.cardBorder,
            },
          ]}
          placeholder="Key takeaways, obstacles identified, and guidance provided..."
          placeholderTextColor={colors.textMuted}
          multiline
          numberOfLines={3}
          value={notes}
          onChangeText={setNotes}
        />

        <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>
          Agreed Action Items:
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.surfaceSecondary,
              color: colors.textPrimary,
              borderColor: colors.cardBorder,
            },
          ]}
          placeholder="e.g. Attend remedial workshop this Friday"
          placeholderTextColor={colors.textMuted}
          value={actionItem}
          onChangeText={setActionItem}
        />

        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: notifyTutor }}
          style={styles.checkboxRow}
          onPress={() => {
            triggerHaptic('selection');
            setNotifyTutor(!notifyTutor);
          }}
        >
          <Ionicons
            name={notifyTutor ? 'checkbox' : 'square-outline'}
            size={20}
            color={roleAccent.color}
          />
          <Text style={[styles.checkboxLabel, { color: colors.textPrimary }]}>
            Copy notes to Class Tutor for proctorial record
          </Text>
        </Pressable>

        <View style={styles.modalButtons}>
          <CustomButton
            title="Cancel"
            variant="secondary"
            onPress={() => setModalVisible(false)}
            style={{ flex: 1 }}
          />
          <CustomButton
            title="Save Record"
            variant="primary"
            onPress={() => {
              triggerHaptic('success');
              handleSaveSession();
            }}
            style={{ flex: 1 }}
          />
        </View>
      </GlassBottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 115 },
  list: { gap: 14 },
  logHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  menteeName: { fontSize: 15.5, fontWeight: '700' },
  menteeRoll: { fontSize: 11.5, marginTop: 1 },
  badgeVerified: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 3.5, borderRadius: 9999, gap: 4 },
  badgeVerifiedText: { fontSize: 10, fontWeight: '700' },
  divider: { height: 1, marginVertical: 12 },
  topicText: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  notesText: { fontSize: 12.5, lineHeight: 18, marginBottom: 12 },
  actionBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 14, borderWidth: 1, gap: 8 },
  actionBoxLabel: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  actionBoxText: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  modalOverlay: { flex: 1, justifyContent: 'flex-end' },
  modalContent: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    padding: 20,
    maxHeight: '88%',
    overflow: 'hidden',
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  inputLabel: { fontSize: 12, fontWeight: '600', marginBottom: 6, marginTop: 10 },
  input: { borderRadius: 14, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 11, fontSize: 13 },
  textArea: { minHeight: 80, textAlignVertical: 'top' },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14, marginBottom: 16 },
  checkboxLabel: { fontSize: 12.5, fontWeight: '500', flex: 1 },
  modalButtons: { flexDirection: 'row', gap: 10, marginTop: 6, marginBottom: 10 },
});
