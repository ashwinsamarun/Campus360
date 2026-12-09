import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import FloatingTabBar from '../components/FloatingTabBar';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { getCelestialTabScreenOptions } from './tabOptions';

import TutorDashboardScreen from '../screens/tutor/TutorDashboardScreen';
import TutorClassScreen from '../screens/tutor/TutorClassScreen';
import TutorMonitoringScreen from '../screens/tutor/TutorMonitoringScreen';
import TutorAlertsScreen from '../screens/tutor/TutorAlertsScreen';
import TeacherProfileScreen from '../screens/teacher/TeacherProfileScreen';

const Tab = createBottomTabNavigator();

export default function TutorTabs() {
  const reduceMotion = useReduceMotion();
  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={getCelestialTabScreenOptions(reduceMotion)}
    >
      <Tab.Screen
        name="Home"
        component={TutorDashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <MaterialIcons name="dashboard" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="My Class"
        component={TutorClassScreen}
        options={{
          tabBarLabel: 'My Class',
          tabBarIcon: ({ color }) => <MaterialIcons name="school" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Attendance"
        component={TutorMonitoringScreen}
        options={{
          tabBarLabel: 'Attendance',
          tabBarIcon: ({ color }) => <MaterialIcons name="pie-chart" size={21} color={color} />,
        }}
      />
      <Tab.Screen
        name="Monitoring"
        component={TutorAlertsScreen}
        options={{
          tabBarLabel: 'Monitoring',
          tabBarIcon: ({ color }) => (
            <View style={styles.iconContainer}>
              <MaterialIcons name="notifications-none" size={22} color={color} />
              <View style={styles.badgeRed}>
                <Text style={styles.badgeText}>2</Text>
              </View>
            </View>
          ),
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
  iconContainer: { position: 'relative', alignItems: 'center', justifyContent: 'center' },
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
  badgeText: { color: '#FFFFFF', fontSize: 9, fontWeight: '800' },
});
