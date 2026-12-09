import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Platform, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeContext';
import { useRoleAccent } from '../hooks/useRoleAccent';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_SPRINGS } from '../theme/motion';
import { triggerHaptic } from '../utils/haptics';

function DockTabItem({
  route,
  options,
  isFocused,
  roleAccent,
  colors,
  reduceMotion,
  hasIndicator,
  onPress,
  onLongPress,
}) {
  const [scaleAnim] = useState(() => new Animated.Value(isFocused ? 1.06 : 1));
  const activeAnimRef = useRef(null);
  const label =
    options.tabBarLabel !== undefined
      ? options.tabBarLabel
      : options.title !== undefined
      ? options.title
      : route.name;

  useEffect(() => {
    activeAnimRef.current?.stop?.();
    if (reduceMotion) {
      scaleAnim.setValue(1);
      return;
    }
    const anim = Animated.spring(scaleAnim, {
      toValue: isFocused ? 1.06 : 1,
      ...MOTION_SPRINGS.tabIcon,
    });
    activeAnimRef.current = anim;
    anim.start();
    return () => anim.stop();
  }, [isFocused, reduceMotion, scaleAnim]);

  const iconColor = isFocused ? roleAccent.color : colors.navBarInactive;

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={options.tabBarAccessibilityLabel || `${label} tab`}
      testID={options.tabBarTestID}
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.tabItem,
        !hasIndicator && isFocused && {
          backgroundColor: roleAccent.bg,
          borderColor: roleAccent.border,
          borderWidth: 1,
        },
        pressed && { opacity: 0.78 },
      ]}
    >
      <Animated.View
        style={[
          styles.tabInner,
          !reduceMotion && { transform: [{ scale: scaleAnim }] },
        ]}
      >
        {options.tabBarIcon
          ? options.tabBarIcon({
              focused: isFocused,
              color: iconColor,
              size: 21,
            })
          : null}

        <Text
          style={[
            styles.tabLabel,
            {
              color: isFocused ? colors.textPrimary : colors.navBarInactive,
              fontWeight: isFocused ? '700' : '500',
            },
          ]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

export default function FloatingTabBar({ state, descriptors, navigation }) {
  const { isDark, colors } = useTheme();
  const roleAccent = useRoleAccent();
  const reduceMotion = useReduceMotion();
  const insets = useSafeAreaInsets();
  const [rowWidth, setRowWidth] = useState(0);
  const [indicatorX] = useState(() => new Animated.Value(0));
  const indicatorAnimRef = useRef(null);
  const hasMountedLayoutRef = useRef(false);

  const routeCount = Array.isArray(state?.routes) ? state.routes.length : 0;
  const slotWidth = routeCount > 0 && rowWidth > 0 ? rowWidth / routeCount : 0;
  const activeIndex = state?.index ?? 0;

  useEffect(() => {
    if (slotWidth <= 0) return;
    const targetX = activeIndex * slotWidth;
    indicatorAnimRef.current?.stop?.();

    if (reduceMotion || !hasMountedLayoutRef.current) {
      indicatorX.setValue(targetX);
      hasMountedLayoutRef.current = true;
      return;
    }

    const anim = Animated.spring(indicatorX, {
      toValue: targetX,
      ...MOTION_SPRINGS.tabPill,
    });
    indicatorAnimRef.current = anim;
    anim.start();
    return () => anim.stop();
  }, [activeIndex, slotWidth, reduceMotion, indicatorX]);

  if (!state || !Array.isArray(state.routes) || !descriptors) {
    return null;
  }

  const bottomOffset = Math.max(insets.bottom, 12);
  const islandBaseBg = colors.navBarBg;
  const islandBorderColor = colors.navBarBorder;
  const sheenColors = colors.glassSheen;

  const shadowStyle =
    Platform.OS === 'ios'
      ? {
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: isDark ? 0.28 : 0.08,
          shadowRadius: 18,
        }
      : { elevation: isDark ? 0 : 2 };

  return (
    <View pointerEvents="box-none" style={styles.outerWrapper}>
      <View style={[styles.shadowShell, shadowStyle, { bottom: bottomOffset }]}>
        <View
          style={[
            styles.floatingBar,
            {
              backgroundColor: islandBaseBg,
              borderColor: islandBorderColor,
            },
          ]}
        >
          <View style={[styles.islandInner, { backgroundColor: islandBaseBg }]}>
            <LinearGradient
              pointerEvents="none"
              colors={sheenColors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />

            <View
              pointerEvents="none"
              style={[
                styles.glassTopHighlight,
                {
                  backgroundColor: isDark
                    ? 'rgba(255, 255, 255, 0.25)'
                    : 'rgba(255, 255, 255, 0.95)',
                },
              ]}
            />

            <View
              style={styles.tabRow}
              onLayout={(e) => {
                const w = e?.nativeEvent?.layout?.width || 0;
                if (w > 0 && Math.abs(w - rowWidth) > 1) {
                  setRowWidth(w);
                }
              }}
            >
              {slotWidth > 0 && (
                <Animated.View
                  pointerEvents="none"
                  style={[
                    styles.activeIndicator,
                    {
                      width: slotWidth,
                      backgroundColor: roleAccent.bg,
                      borderColor: roleAccent.border,
                      transform: [{ translateX: indicatorX }],
                    },
                  ]}
                />
              )}

              {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const isFocused = state.index === index;

                const onPress = () => {
                  triggerHaptic('selection');
                  const event = navigation.emit({
                    type: 'tabPress',
                    target: route.key,
                    canPreventDefault: true,
                  });

                  if (!isFocused && !event.defaultPrevented) {
                    navigation.navigate(route.name);
                  }
                };

                const onLongPress = () => {
                  navigation.emit({
                    type: 'tabLongPress',
                    target: route.key,
                  });
                };

                return (
                  <DockTabItem
                    key={route.key}
                    route={route}
                    options={options}
                    isFocused={isFocused}
                    roleAccent={roleAccent}
                    colors={colors}
                    reduceMotion={reduceMotion}
                    hasIndicator={slotWidth > 0}
                    onPress={onPress}
                    onLongPress={onLongPress}
                  />
                );
              })}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    zIndex: 999,
  },
  shadowShell: {
    position: 'absolute',
    width: '92%',
    maxWidth: 440,
    borderRadius: 9999,
  },
  floatingBar: {
    height: 64,
    borderRadius: 9999,
    borderWidth: 1,
    overflow: 'hidden',
  },
  islandInner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 10,
    position: 'relative',
  },
  glassTopHighlight: {
    position: 'absolute',
    top: 0,
    left: 24,
    right: 24,
    height: 1,
    opacity: 0.7,
  },
  tabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: '100%',
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    top: 4,
    bottom: 4,
    borderRadius: 9999,
    borderWidth: 1,
  },
  tabItem: {
    flex: 1,
    minHeight: 48,
    marginVertical: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 4,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 10.5,
    marginTop: 2.5,
    letterSpacing: -0.1,
  },
});
