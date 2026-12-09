import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import FloatingTabBar from '../components/FloatingTabBar';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { getCelestialTabScreenOptions } from './tabOptions';

import MentorDashboardScreen from '../screens/mentor/MentorDashboardScreen';
import MentorMenteesScreen from '../screens/mentor/MentorMenteesScreen';
import MentorSessionsScreen from '../screens/mentor/MentorSessionsScreen';
import MentorPlansScreen from '../screens/mentor/MentorPlansScreen';
import MentorProfileScreen from '../screens/mentor/MentorProfileScreen';

const Tab = createBottomTabNavigator();

export default function MentorTabs() {
  const reduceMotion = useReduceMotion();
  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={getCelestialTabScreenOptions(reduceMotion)}
    >
      <Tab.Screen
        name="Home"
        component={MentorDashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <MaterialIcons name="dashboard" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Mentees"
        component={MentorMenteesScreen}
        options={{
          tabBarLabel: 'Mentees',
          tabBarIcon: ({ color }) => <MaterialIcons name="groups" size={22} color={color} />,
        }}
      />
      <Tab.Screen
        name="Sessions"
        component={MentorSessionsScreen}
        options={{
          tabBarLabel: 'Sessions',
          tabBarIcon: ({ color }) => (
            <View style={styles.iconContainer}>
              <MaterialIcons name="event-note" size={21} color={color} />
              <View style={styles.badgeIndicator}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Plans"
        component={MentorPlansScreen}
        options={{
          tabBarLabel: 'Plans',
          tabBarIcon: ({ color }) => <Ionicons name="trending-up" size={21} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={MentorProfileScreen}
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
