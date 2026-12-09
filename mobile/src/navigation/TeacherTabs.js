import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import FloatingTabBar from '../components/FloatingTabBar';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { getCelestialTabScreenOptions } from './tabOptions';

import TeacherDashboardScreen from '../screens/faculty/TeacherDashboardScreen';
import TeacherSubjectsScreen from '../screens/teacher/TeacherSubjectsScreen';
import LiveAttendanceScreen from '../screens/faculty/LiveAttendanceScreen';
import SubjectAnalyticsScreen from '../screens/faculty/SubjectAnalyticsScreen';
import TeacherProfileScreen from '../screens/teacher/TeacherProfileScreen';

const Tab = createBottomTabNavigator();

export default function TeacherTabs() {
  const reduceMotion = useReduceMotion();
  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={getCelestialTabScreenOptions(reduceMotion)}
    >
      <Tab.Screen
        name="Home"
        component={TeacherDashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <MaterialIcons name="dashboard" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Subjects"
        component={TeacherSubjectsScreen}
        options={{
          tabBarLabel: 'Subjects',
          tabBarIcon: ({ color }) => <MaterialIcons name="menu-book" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Students"
        component={LiveAttendanceScreen}
        options={{
          tabBarLabel: 'Students',
          tabBarIcon: ({ color }) => (
            <View style={styles.iconContainer}>
              <MaterialIcons name="group" size={22} color={color} />
              <View style={styles.badgeRed}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Monitoring"
        component={SubjectAnalyticsScreen}
        options={{
          tabBarLabel: 'Monitoring',
          tabBarIcon: ({ color }) => <MaterialIcons name="bar-chart" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={TeacherProfileScreen}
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
