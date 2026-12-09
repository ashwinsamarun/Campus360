import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import GlassBottomSheet from './GlassBottomSheet';
import { useTheme } from '../theme/ThemeContext';
import { useApp } from '../context/AppContext';
import { getRoleAccent } from '../theme/tokens';
import { triggerHaptic } from '../utils/haptics';

export default function RoleModal() {
  const { isDark, colors } = useTheme();
  const { activeModal, setActiveModal, role, handleRoleSelect } = useApp();

  const isVisible = activeModal === 'role';

  const roles = [
    {
      id: 'student',
      title: 'Student Dossier',
      subtitle: 'Alex Mercer (Student A) • Class S4 BCA',
      icon: 'school',
      badge: 'Active',
    },
    {
      id: 'faculty_teacher',
      title: 'Subject Teacher View',
      subtitle: 'Mark Entry & Lab Grading',
      icon: 'cast-for-education',
      badge: 'Live',
    },
    {
      id: 'class_tutor',
      title: 'Class Tutor & Proctor',
      subtitle: 'Cohort Attendance Authorization',
      icon: 'co-present',
      badge: 'Demo Mode',
    },
    {
      id: 'mentor',
      title: 'Faculty Mentor View',
      subtitle: 'Mentee Trajectory & Sign-off',
      icon: 'psychology',
      badge: 'Demo Mode',
    },
    {
      id: 'admin',
      title: 'System Administrator / Dean',
      subtitle: 'Institution Overview & Governance',
      icon: 'admin-panel-settings',
      badge: 'Restricted',
    },
  ];

  return (
    <GlassBottomSheet
      visible={isVisible}
      onClose={() => setActiveModal(null)}
      title="Switch Academic Role"
      subtitle="Select authorized identity view"
    >
      <View style={styles.list}>
        {roles.map((item) => {
          const isActive = role === item.id;
          const accent = getRoleAccent(item.id, isDark);
          return (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.roleCard,
                {
                  backgroundColor: isActive ? accent.bg : colors.surfaceSecondary,
                  borderColor: isActive ? accent.color : colors.glassBorderSubtle,
                },
              ]}
              onPress={() => {
                triggerHaptic('selection');
                handleRoleSelect(item.id);
              }}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
            >
              <View style={styles.roleCardLeft}>
                <View
                  style={[
                    styles.iconBox,
                    {
                      backgroundColor: isActive ? accent.color : colors.surfaceSubtle,
                      borderColor: isActive ? accent.border : colors.glassBorderSubtle,
                    },
                  ]}
                >
                  <MaterialIcons
                    name={item.icon}
                    size={18}
                    color={isActive ? accent.onAccent : accent.color}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      styles.roleTitle,
                      { color: isActive ? accent.color : colors.textPrimary },
                    ]}
                  >
                    {item.title}
                  </Text>
                  <Text style={[styles.roleSubtitle, { color: colors.textSecondary }]}>
                    {item.subtitle}
                  </Text>
                </View>
              </View>
              <View style={styles.roleCardRight}>
                {isActive ? (
                  <MaterialIcons name="check-circle" size={20} color={accent.color} />
                ) : (
                  <Text style={[styles.badgeText, { color: colors.textMuted }]}>
                    {item.badge}
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </GlassBottomSheet>
  );
}

const styles = StyleSheet.create({
  list: { gap: 10 },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 13,
    borderRadius: 18,
    borderWidth: 1,
  },
  roleCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  iconBox: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  roleTitle: { fontSize: 13.5, fontWeight: '700' },
  roleSubtitle: { fontSize: 11, marginTop: 1.5 },
  roleCardRight: { marginLeft: 8 },
  badgeText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
});
