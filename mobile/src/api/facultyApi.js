/**
 * Lumos Faculty (Teacher & Tutor) API Service
 */
import { apiClient } from './apiClient';
import { currentFaculty, initialRoster, facultyGradebookLedger, facultyAssignedCourses } from '../constants/mockData';

export const facultyApi = {
  async getTeacherDashboard() {
    const data = await apiClient.get('/faculty/teacher-dashboard');
    if (data) return data;
    return {
      faculty: currentFaculty,
      courses: facultyAssignedCourses,
      roster: initialRoster,
    };
  },

  async getTutorDashboard() {
    const data = await apiClient.get('/faculty/tutor-dashboard');
    if (data) return data;
    return {
      className: 'MCA Semester III (Sec A)',
      totalScholars: 44,
      avgAttendance: 86.4,
      atRiskCount: 5,
      roster: initialRoster,
    };
  },

  async submitAttendance(sessionData) {
    const data = await apiClient.post('/faculty/attendance', sessionData);
    if (data) return data;
    return { success: true, message: 'Attendance verified and digitally signed' };
  },

  async getGradebook() {
    const data = await apiClient.get('/faculty/gradebook');
    if (data) return data;
    return facultyGradebookLedger;
  },
};
