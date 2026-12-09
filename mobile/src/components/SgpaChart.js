import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../theme/ThemeContext';

export default function SgpaChart({ width = 340, height = 130 }) {
  const { isDark, colors } = useTheme();

  const primaryLineColor = colors.accentBlue || '#38BDF8';
  const targetGoldColor = isDark ? colors.accentGold : '#D4AF37';

  return (
    <View style={styles.chartWrapper}>
      <Svg width="100%" height={height} viewBox="0 0 340 140">
        <Defs>
          <LinearGradient id="sgpaGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={primaryLineColor} stopOpacity="0.25" />
            <Stop offset="100%" stopColor={primaryLineColor} stopOpacity="0.0" />
          </LinearGradient>
          <LinearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0%" stopColor={primaryLineColor} />
            <Stop offset="50%" stopColor={primaryLineColor} />
            <Stop offset="100%" stopColor={targetGoldColor} />
          </LinearGradient>
        </Defs>

        {/* 8.00 Distinction Cutoff Line */}
        <Line
          x1="20"
          y1="85"
          x2="320"
          y2="85"
          stroke={colors.borderSubtle}
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <SvgText
          x="24"
          y="80"
          fill={colors.textMuted}
          fontSize="9"
          fontWeight="600"
        >
          8.00 DISTINCTION BENCHMARK
        </SvgText>

        {/* 7.42 Class Mean */}
        <Line
          x1="20"
          y1="112"
          x2="320"
          y2="112"
          stroke={colors.borderSubtle}
          strokeWidth="0.8"
          strokeDasharray="3 3"
        />
        <SvgText
          x="24"
          y="124"
          fill={colors.textMuted}
          fontSize="8"
        >
          Class Mean: 7.42
        </SvgText>

        {/* Gradient fill area under curve */}
        <Path
          d="M 50 78 L 170 65 L 290 35 L 290 130 L 50 130 Z"
          fill="url(#sgpaGrad)"
        />

        {/* The Trajectory Curve */}
        <Path
          d="M 50 78 L 170 65 L 290 35"
          stroke="url(#lineGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Sem I Node */}
        <Circle cx="50" cy="78" r="4.5" fill={colors.surface} stroke={primaryLineColor} strokeWidth="2.5" />
        <SvgText x="50" y="68" fill={colors.textPrimary} fontSize="10" fontWeight="700" textAnchor="middle">
          8.24
        </SvgText>
        <SvgText x="50" y="138" fill={colors.textMuted} fontSize="9.5" textAnchor="middle">
          Sem I
        </SvgText>

        {/* Sem II Node */}
        <Circle cx="170" cy="65" r="4.5" fill={colors.surface} stroke={primaryLineColor} strokeWidth="2.5" />
        <SvgText x="170" y="55" fill={colors.textPrimary} fontSize="10" fontWeight="700" textAnchor="middle">
          8.42
        </SvgText>
        <SvgText x="170" y="138" fill={colors.textMuted} fontSize="9.5" textAnchor="middle">
          Sem II
        </SvgText>

        {/* Sem III (Proj) Gold Node */}
        <Circle cx="290" cy="35" r="5" fill={targetGoldColor} stroke={colors.surface} strokeWidth="2" />
        <Circle cx="290" cy="35" r="8.5" stroke={targetGoldColor} strokeWidth="1.2" strokeDasharray="2 2" fill="none" />
        <SvgText x="290" y="24" fill={targetGoldColor} fontSize="11" fontWeight="800" textAnchor="middle">
          8.74
        </SvgText>
        <SvgText x="290" y="138" fill={targetGoldColor} fontSize="9.5" fontWeight="700" textAnchor="middle">
          Sem III (Proj)
        </SvgText>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  chartWrapper: {
    width: '100%',
    paddingVertical: 4,
  },
});
