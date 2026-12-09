import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import FloatingTabBar from '../components/FloatingTabBar';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { getCelestialTabScreenOptions } from './tabOptions';

import StudentDashboardScreen from '../screens/student/StudentDashboardScreen';
import AcademicsAnalyticsScreen from '../screens/student/AcademicsAnalyticsScreen';
import AttendanceCalculatorScreen from '../screens/student/AttendanceCalculatorScreen';
import TimetableScreen from '../screens/student/TimetableScreen';
import ProfileSettingsScreen from '../screens/student/ProfileSettingsScreen';

const Tab = createBottomTabNavigator();

export default function StudentTabs() {
  const reduceMotion = useReduceMotion();
  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={getCelestialTabScreenOptions(reduceMotion)}
    >
      <Tab.Screen
        name="Home"
        component={StudentDashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <MaterialIcons name="home-filled" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Academics"
        component={AcademicsAnalyticsScreen}
        options={{
          tabBarLabel: 'Academics',
          tabBarIcon: ({ color }) => <MaterialIcons name="school" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Attendance"
        component={AttendanceCalculatorScreen}
        options={{
          tabBarLabel: 'Attendance',
          tabBarIcon: ({ color }) => (
            <View style={styles.iconContainer}>
              <MaterialIcons name="pie-chart" size={21} color={color} />
              <View style={styles.badgeRed}>
                <Text style={styles.badgeText}>1</Text>
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Timetable"
        component={TimetableScreen}
        options={{
          tabBarLabel: 'Timetable',
          tabBarIcon: ({ color }) => <MaterialIcons name="calendar-today" size={20} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileSettingsScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => <Ionicons name="person-circle-outline" size={23} color={color} />,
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
    right: -7,
    backgroundColor: '#EF4444',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 1,
    minWidth: 14,
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
});
