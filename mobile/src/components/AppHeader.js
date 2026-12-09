import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { useApp } from '../context/AppContext';
import { localAssets } from '../constants/mockData';
import { useRoleAccent } from '../hooks/useRoleAccent';
import { triggerHaptic } from '../utils/haptics';

export default function AppHeader({
  title,
  navigation,
  showBack = false,
  hideProfile = false,
}) {
  const { isDark, colors, toggleTheme } = useTheme();
  const { persona, role } = useApp();
  const roleAccent = useRoleAccent();
  const insets = useSafeAreaInsets();

  let nav = navigation;
  try {
    const hookNav = useNavigation();
    if (!nav) nav = hookNav;
  } catch (_e) {
    // Fallback if rendered outside navigator context
  }

  const isStudent = (role || persona) === 'student';

  const islandBaseBg = colors.navBarBg;
  const islandBorderColor = colors.navBarBorder;
  const sheenColors = colors.glassSheen;
  const controlBg = isDark
    ? 'rgba(186, 214, 255, 0.10)'
    : 'rgba(15, 23, 42, 0.05)';

  const renderIslandInner = () => (
    <View style={[styles.islandInner, { backgroundColor: islandBaseBg }]}>
      {/* Diagonal Liquid Glass Specular Sheen */}
      <LinearGradient
        pointerEvents="none"
        colors={sheenColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Top Crisp Specular Rim Reflection */}
      <View
        pointerEvents="none"
        style={[
          styles.topRimHighlight,
          {
            backgroundColor: isDark
              ? 'rgba(255, 255, 255, 0.28)'
              : 'rgba(255, 255, 255, 0.95)',
          },
        ]}
      />

      {/* Left: Lumos Emblem + Wordmark (or Back + Screen Title) */}
      <View style={styles.brandLeft}>
        {showBack ? (
          <TouchableOpacity
            style={[styles.backBtn, { backgroundColor: controlBg }]}
            onPress={() => {
              triggerHaptic('selection');
              if (nav?.canGoBack && nav.canGoBack()) {
                nav.goBack();
              } else if (nav?.navigate) {
                nav.navigate(role === 'admin' ? 'Overview' : 'Home');
              }
            }}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
        ) : (
          <Image
            source={localAssets.lumosLogo}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="Lumos logo"
          />
        )}

        <Text
          style={[
            showBack ? styles.screenHeaderTitle : styles.brandTitle,
            { color: colors.textPrimary },
          ]}
          numberOfLines={1}
        >
          {showBack && title ? title : 'LUMOS'}
        </Text>
      </View>

      {/* Right: Theme Toggle & Profile Entry */}
      <View style={styles.actionsRight}>
        <TouchableOpacity
          style={[styles.iconActionBtn, { backgroundColor: controlBg }]}
          onPress={() => {
            triggerHaptic('light');
            toggleTheme();
          }}
          accessibilityRole="button"
          accessibilityLabel={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          <Ionicons
            name={isDark ? 'sunny-outline' : 'moon-outline'}
            size={18}
            color={roleAccent.color}
          />
        </TouchableOpacity>

        {!hideProfile && (
          <TouchableOpacity
            style={styles.avatarTouchTarget}
            onPress={() => {
              triggerHaptic('selection');
              if (nav?.navigate) {
                nav.navigate(role === 'admin' ? 'System' : 'Profile');
              }
            }}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Open profile and settings"
          >
            <Image
              source={isStudent ? localAssets.profileAshwin : localAssets.facultyAntony}
              style={[
                styles.avatar,
                {
                  borderColor: roleAccent.color,
                },
              ]}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <View
      style={[
        styles.wrapper,
        {
          paddingTop: insets.top > 0 ? insets.top + 6 : 12,
        },
      ]}
    >
      <View
        style={[
          styles.islandShadowWrap,
          Platform.OS === 'ios'
            ? {
                shadowColor: '#000000',
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: isDark ? 0.28 : 0.08,
                shadowRadius: 18,
              }
            : { elevation: isDark ? 0 : 2 },
        ]}
      >
        {Platform.OS === 'ios' ? (
          <BlurView
            intensity={36}
            tint={isDark ? 'systemThinMaterialDark' : 'systemThinMaterialLight'}
            style={[styles.islandCapsule, { borderColor: islandBorderColor }]}
          >
            {renderIslandInner()}
          </BlurView>
        ) : (
          <View style={[styles.islandCapsule, { borderColor: islandBorderColor }]}>
            {renderIslandInner()}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingBottom: 6,
    backgroundColor: 'transparent',
  },
  islandShadowWrap: {
    borderRadius: 9999,
  },
  islandCapsule: {
    borderRadius: 9999,
    borderWidth: 1,
    overflow: 'hidden',
  },
  islandInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 54,
    paddingHorizontal: 12,
    position: 'relative',
  },
  topRimHighlight: {
    position: 'absolute',
    top: 0,
    left: 24,
    right: 24,
    height: 1,
    opacity: 0.7,
  },
  brandLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  logo: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginLeft: 4,
    marginRight: 10,
  },
  brandTitle: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  screenHeaderTitle: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
    flex: 1,
  },
  actionsRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconActionBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTouchTarget: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.2,
    overflow: 'hidden',
  },
});
