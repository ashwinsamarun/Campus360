import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import GlassBottomSheet from './GlassBottomSheet';
import CustomButton from './CustomButton';
import { useTheme } from '../theme/ThemeContext';
import { useApp } from '../context/AppContext';
import { useRoleAccent } from '../hooks/useRoleAccent';
import { triggerHaptic } from '../utils/haptics';

export default function CoeExportModal() {
  const { colors } = useTheme();
  const roleAccent = useRoleAccent();
  const { activeModal, setActiveModal, showToast } = useApp();

  const isVisible = activeModal === 'coeExport';

  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [inclusions, setInclusions] = useState({
    copo: true,
    signoff: true,
    atRisk: true,
    maskSensitive: true,
  });

  const toggleInclusion = (key) => {
    triggerHaptic('selection');
    setInclusions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDownload = () => {
    triggerHaptic('success');
    setActiveModal(null);
    showToast(`CoE Report (${selectedFormat.toUpperCase()}) successfully exported with digital seal`);
  };

  const formats = [
    {
      id: 'pdf',
      title: 'Official CoE Examination PDF',
      size: '2.4 MB',
      icon: 'picture-as-pdf',
      iconColor: '#F87171',
      desc: "Official layout with Dean/CoE signature stamps and CO-PO mapping.",
    },
    {
      id: 'xlsx',
      title: 'Detailed Ledger (.xlsx Excel)',
      size: '640 KB',
      icon: 'table-view',
      iconColor: colors.emerald,
      desc: 'Raw component-wise scores, attendance compliance percentage, registration IDs, and formula-linked grade conversions.',
    },
    {
      id: 'zip',
      title: 'Complete Course Audit Bundle (.ZIP)',
      size: '4.8 MB',
      icon: 'folder-zip',
      iconColor: roleAccent.color,
      desc: 'Combined official PDF + Excel ledger + rubric verification logs + continuous assessment question papers.',
    },
  ];

  return (
    <GlassBottomSheet
      visible={isVisible}
      onClose={() => setActiveModal(null)}
      title="Export Gradebook Report"
      subtitle="MCA 301: Distributed Systems & Cloud Arch. • Odd Sem 2024-25"
      badgeText="VERIFIED EXPORT"
      badgeColor={colors.emerald}
    >
      <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>SELECT REPORT FORMAT</Text>
      <View style={styles.formatList}>
        {formats.map((f) => {
          const isSelected = selectedFormat === f.id;
          return (
            <TouchableOpacity
              key={f.id}
              style={[
                styles.formatCard,
                {
                  backgroundColor: isSelected ? roleAccent.bg : colors.surfaceSecondary,
                  borderColor: isSelected ? roleAccent.color : colors.glassBorderSubtle,
                  borderWidth: isSelected ? 1.5 : 1,
                },
              ]}
              onPress={() => {
                triggerHaptic('selection');
                setSelectedFormat(f.id);
              }}
              activeOpacity={0.8}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
            >
              <View style={{ flexDirection: 'row', gap: 10, flex: 1 }}>
                <View
                  style={[
                    styles.formatIconWrap,
                    {
                      backgroundColor: colors.surfaceSubtle,
                      borderColor: colors.glassBorderSubtle,
                    },
                  ]}
                >
                  <MaterialIcons name={f.icon} size={22} color={f.iconColor} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                    <Text style={[styles.formatTitle, { color: colors.textPrimary }]}>{f.title}</Text>
                    <View style={[styles.sizeBadge, { backgroundColor: roleAccent.bg }]}>
                      <Text style={[styles.sizeText, { color: roleAccent.color }]}>{f.size}</Text>
                    </View>
                  </View>
                  <Text style={[styles.formatDesc, { color: colors.textSecondary }]}>{f.desc}</Text>
                </View>
              </View>
              <View
                style={[
                  styles.radio,
                  {
                    borderColor: isSelected ? roleAccent.color : colors.glassBorder,
                    backgroundColor: isSelected ? roleAccent.color : 'transparent',
                  },
                ]}
              >
                {isSelected && <MaterialIcons name="check" size={12} color={roleAccent.onAccent} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={[styles.sectionTitle, { color: colors.textMuted, marginTop: 18 }]}>
        EXPORT OPTIONS & INCLUSIONS
      </Text>
      <View
        style={[
          styles.inclusionsBox,
          { backgroundColor: colors.surfaceSecondary, borderColor: colors.glassBorderSubtle },
        ]}
      >
        {[
          { key: 'copo', label: 'Include CO-PO Attainment Matrix (NBA Tier-1)', icon: 'analytics' },
          { key: 'signoff', label: 'Include Faculty Digital Sign-off (FAC-MCA-014)', icon: 'verified-user' },
          { key: 'atRisk', label: 'Include At-Risk & Remedial Annotations', icon: 'assignment-late' },
          { key: 'maskSensitive', label: 'Mask Sensitive Phone & Kin Details', icon: 'shield' },
        ].map((inc, i) => (
          <TouchableOpacity
            key={inc.key}
            style={[
              styles.inclusionRow,
              i > 0 && { borderTopWidth: 1, borderTopColor: colors.glassBorderSubtle },
            ]}
            onPress={() => toggleInclusion(inc.key)}
            activeOpacity={0.75}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: inclusions[inc.key] }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, paddingRight: 8 }}>
              <MaterialIcons name={inc.icon} size={16} color={colors.emerald} />
              <Text style={[styles.inclusionLabel, { color: colors.textPrimary }]}>{inc.label}</Text>
            </View>
            <View
              style={[
                styles.checkbox,
                {
                  backgroundColor: inclusions[inc.key] ? colors.emerald : 'transparent',
                  borderColor: inclusions[inc.key] ? colors.emerald : colors.glassBorder,
                },
              ]}
            >
              {inclusions[inc.key] && <MaterialIcons name="check" size={12} color="#FFFFFF" />}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <CustomButton
        title={`Generate & Download CoE Report (${selectedFormat.toUpperCase()})`}
        variant="gold"
        icon={<MaterialIcons name="download" size={18} color={roleAccent.onAccent} />}
        onPress={handleDownload}
        style={{ marginTop: 18, backgroundColor: roleAccent.color }}
        textStyle={{ color: roleAccent.onAccent }}
      />
    </GlassBottomSheet>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 10.5, fontWeight: '700', letterSpacing: 0.6, marginBottom: 8 },
  formatList: { gap: 10 },
  formatCard: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', padding: 13, borderRadius: 18 },
  formatIconWrap: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  formatTitle: { fontSize: 13, fontWeight: '700' },
  sizeBadge: { paddingHorizontal: 6, paddingVertical: 1.5, borderRadius: 9999 },
  sizeText: { fontSize: 9.5, fontWeight: '700' },
  formatDesc: { fontSize: 11, marginTop: 3, lineHeight: 15 },
  radio: { width: 19, height: 19, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  inclusionsBox: { borderRadius: 18, borderWidth: 1, overflow: 'hidden' },
  inclusionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 13, paddingVertical: 12 },
  inclusionLabel: { fontSize: 12, fontWeight: '500' },
  checkbox: { width: 19, height: 19, borderRadius: 5, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
});
