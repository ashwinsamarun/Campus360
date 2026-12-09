import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import FloatingTabBar from '../components/FloatingTabBar';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { getCelestialTabScreenOptions } from './tabOptions';

import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';
import AdminUsersScreen from '../screens/admin/AdminUsersScreen';
import AdminAssignmentsScreen from '../screens/admin/AdminAssignmentsScreen';
import AdminActivityScreen from '../screens/admin/AdminActivityScreen';
import AdminSettingsScreen from '../screens/admin/AdminSettingsScreen';

const Tab = createBottomTabNavigator();

export default function AdminTabs() {
  const reduceMotion = useReduceMotion();
  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={getCelestialTabScreenOptions(reduceMotion)}
    >
      <Tab.Screen
        name="Overview"
        component={AdminDashboardScreen}
        options={{
          tabBarLabel: 'Overview',
          tabBarIcon: ({ color }) => <MaterialIcons name="dashboard" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Users"
        component={AdminUsersScreen}
        options={{
          tabBarLabel: 'Users',
          tabBarIcon: ({ color }) => <Ionicons name="people-sharp" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Academics"
        component={AdminAssignmentsScreen}
        options={{
          tabBarLabel: 'Academics',
          tabBarIcon: ({ color }) => <MaterialIcons name="school" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Assignments"
        component={AdminActivityScreen}
        options={{
          tabBarLabel: 'Assignments',
          tabBarIcon: ({ color }) => (
            <View style={styles.iconContainer}>
              <MaterialIcons name="assignment-ind" size={21} color={color} />
              <View style={styles.badgeIndicator}>
                <Text style={styles.badgeText}>5</Text>
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="System"
        component={AdminSettingsScreen}
        options={{
          tabBarLabel: 'System',
          tabBarIcon: ({ color }) => <Ionicons name="settings-sharp" size={21} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconContainer: { position: 'relative', alignItems: 'center', justifyContent: 'center' },
  badgeIndicator: {
    position: 'absolute',
    top: -2,
    right: -7,
    backgroundColor: '#3B82F6',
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
