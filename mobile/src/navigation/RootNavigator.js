import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { MOTION_DURATIONS } from '../theme/motion';

import StudentTabs from './StudentTabs';
import TeacherTabs from './TeacherTabs';
import TutorTabs from './TutorTabs';
import MentorTabs from './MentorTabs';
import AdminTabs from './AdminTabs';
import AuthStack from './AuthStack';

import LiveAttendanceScreen from '../screens/faculty/LiveAttendanceScreen';
import AppMapHubScreen from '../screens/shared/AppMapHubScreen';
import TimetableScreen from '../screens/student/TimetableScreen';
import ImprovementSuggestionsScreen from '../screens/student/ImprovementSuggestionsScreen';
import StudentMentorScreen from '../screens/student/StudentMentorScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { role, isAuthenticated } = useApp();
  const reduceMotion = useReduceMotion();

  const detailOptions = {
    animation: reduceMotion ? 'none' : 'slide_from_right',
    animationDuration: reduceMotion ? 0 : MOTION_DURATIONS.screen,
    gestureEnabled: true,
    fullScreenGestureEnabled: true,
  };

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: reduceMotion ? 'none' : 'fade',
        animationDuration: reduceMotion ? 0 : MOTION_DURATIONS.standard,
        detachInactiveScreens: false,
        contentStyle: { backgroundColor: 'transparent' },
      }}
    >
      {!isAuthenticated ? (
        <Stack.Screen name="AuthStack" component={AuthStack} />
      ) : (
        <>
          {/* Active role primary mount - strict isolation */}
          {role === 'student' && (
            <>
              <Stack.Screen name="StudentPortal" component={StudentTabs} />
              <Stack.Screen
                name="Timetable"
                component={TimetableScreen}
                options={detailOptions}
              />
              <Stack.Screen
                name="ImprovementSuggestions"
                component={ImprovementSuggestionsScreen}
                options={detailOptions}
              />
              <Stack.Screen
                name="StudentMentor"
                component={StudentMentorScreen}
                options={detailOptions}
              />
            </>
          )}
          {role === 'faculty_teacher' && (
            <>
              <Stack.Screen name="TeacherPortal" component={TeacherTabs} />
              <Stack.Screen
                name="LiveAttendanceTerminal"
                component={LiveAttendanceScreen}
                options={detailOptions}
              />
            </>
          )}
          {role === 'class_tutor' && (
            <>
              <Stack.Screen name="TutorPortal" component={TutorTabs} />
              <Stack.Screen
                name="LiveAttendanceTerminal"
                component={LiveAttendanceScreen}
                options={detailOptions}
              />
            </>
          )}
          {role === 'mentor' && (
            <Stack.Screen name="MentorPortal" component={MentorTabs} />
          )}
          {role === 'admin' && (
            <Stack.Screen name="AdminPortal" component={AdminTabs} />
          )}

          {/* Shared navigation directory (role-validated internally) */}
          <Stack.Screen
            name="AppMapHub"
            component={AppMapHubScreen}
            options={{
              animation: reduceMotion ? 'none' : 'slide_from_bottom',
              animationDuration: reduceMotion ? 0 : MOTION_DURATIONS.screen,
              gestureEnabled: true,
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
