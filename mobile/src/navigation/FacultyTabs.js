import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import FloatingTabBar from '../components/FloatingTabBar';

import TeacherDashboardScreen from '../screens/faculty/TeacherDashboardScreen';
import LiveAttendanceScreen from '../screens/faculty/LiveAttendanceScreen';
import SubjectAnalyticsScreen from '../screens/faculty/SubjectAnalyticsScreen';

const Tab = createBottomTabNavigator();

export default function FacultyTabs() {
  const { isDark, colors } = useTheme();

  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={TeacherDashboardScreen}
        options={{
          tabBarLabel: 'Dashboard',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="dashboard" size={22} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="MySubjects"
        component={SubjectAnalyticsScreen}
        options={{
          tabBarLabel: 'My Subjects',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="menu-book" size={22} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Students"
        component={LiveAttendanceScreen}
        options={{
          tabBarLabel: 'Students',
          tabBarIcon: ({ color }) => (
            <View style={styles.iconContainer}>
              <MaterialIcons name="group" size={23} color={color} />
              <View style={styles.badgeRed}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={SubjectAnalyticsScreen}
        options={{
          tabBarLabel: 'Analytics',
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.iconContainer}>
              <MaterialIcons name="bar-chart" size={24} color={color} />
              {focused && <View style={[styles.activeDot, { backgroundColor: color }]} />}
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeRed: {
    position: 'absolute',
    top: -2,
    right: -8,
    backgroundColor: '#BA1A1A',
    borderRadius: 7,
    minWidth: 14,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
    lineHeight: 11,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 1,
  },
});
