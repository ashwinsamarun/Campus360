import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Platform, Pressable, Animated } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { AppProvider, useApp } from './src/context/AppContext';
import { useReduceMotion } from './src/hooks/useReduceMotion';
import { MOTION_DURATIONS, MOTION_EASING } from './src/theme/motion';
import RootNavigator from './src/navigation/RootNavigator';
import BarcodeModal from './src/components/BarcodeModal';
import CoeExportModal from './src/components/CoeExportModal';
import LoadingOverlay from './src/components/LoadingOverlay';
import AtmosphericBackground from './src/components/AtmosphericBackground';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn('Lumos recovery boundary caught error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.errorBoundary}>
          <Ionicons name="alert-circle-outline" size={44} color="#0284C7" />
          <Text style={styles.errorTitle}>Unable to display this view</Text>
          <Text style={styles.errorSub}>Tap below to restore the Lumos workspace.</Text>
          <Pressable
            style={styles.errorBtn}
            onPress={() => this.setState({ hasError: false })}
          >
            <Text style={styles.errorBtnText}>Reload Workspace</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}

function AnimatedToastBanner({ message, isDark, bottomOffset }) {
  const reduceMotion = useReduceMotion();
  const [fadeAnim] = useState(() => new Animated.Value(reduceMotion ? 1 : 0));
  const [slideAnim] = useState(() => new Animated.Value(reduceMotion ? 0 : 12));

  useEffect(() => {
    if (!message) return undefined;
    if (reduceMotion) {
      fadeAnim.setValue(1);
      slideAnim.setValue(0);
      return undefined;
    }
    fadeAnim.setValue(0);
    slideAnim.setValue(12);
    const anim = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: MOTION_DURATIONS.quick,
        easing: MOTION_EASING.standard,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: MOTION_DURATIONS.quick,
        easing: MOTION_EASING.standard,
        useNativeDriver: true,
      }),
    ]);
    anim.start();
    return () => anim.stop();
  }, [message, reduceMotion, fadeAnim, slideAnim]);

  if (!message) return null;

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[
        styles.toastContainer,
        {
          backgroundColor: isDark ? '#1E293B' : '#0F172A',
          shadowColor: '#000000',
          bottom: bottomOffset,
          opacity: fadeAnim,
          transform: [{ translateY: reduceMotion ? 0 : slideAnim }],
        },
      ]}
    >
      <Ionicons name="checkmark-circle" size={18} color="#10B981" style={{ marginRight: 8 }} />
      <Text style={styles.toastText}>{message}</Text>
    </Animated.View>
  );
}

function AppContent() {
  const { isDark, colors } = useTheme();
  const { toastMessage, globalLoading } = useApp();
  const insets = useSafeAreaInsets();

  const baseNavTheme = isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseNavTheme,
    dark: isDark,
    colors: {
      ...baseNavTheme.colors,
      primary: colors.primary,
      background: 'transparent',
      card: colors.surface,
      text: colors.textPrimary,
      border: colors.cardBorder,
      notification: colors.accent,
    },
  };

  return (
    <AtmosphericBackground style={styles.root}>
      <StatusBar style={isDark ? 'light' : 'dark'} translucent />
      <NavigationContainer theme={navigationTheme}>
        <RootNavigator />
      </NavigationContainer>

      {/* Global Modals */}
      <BarcodeModal />
      <CoeExportModal />

      {/* Global Loading Overlay */}
      <LoadingOverlay
        visible={Boolean(globalLoading?.visible)}
        message={globalLoading?.message}
        subtext={globalLoading?.subtext}
      />

      {/* Global Interactive Toast Notification */}
      <AnimatedToastBanner
        message={toastMessage}
        isDark={isDark}
        bottomOffset={insets.bottom > 0 ? insets.bottom + 70 : 80}
      />
    </AtmosphericBackground>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppProvider>
          <AppErrorBoundary>
            <AppContent />
          </AppErrorBoundary>
        </AppProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  errorBoundary: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#EAF3F4',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
    marginTop: 12,
  },
  errorSub: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
    marginBottom: 18,
    textAlign: 'center',
  },
  errorBtn: {
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 9999,
    backgroundColor: '#111111',
  },
  errorBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  toastContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 90 : 80,
    alignSelf: 'center',
    maxWidth: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 9999,
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '600',
  },
});
