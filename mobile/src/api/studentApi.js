/**
 * Lumos Student API Service
 */
import { apiClient } from './apiClient';
import { currentStudent, studentCourses, todaySchedule } from '../constants/mockData';

export const studentApi = {
  async getDashboard() {
    const data = await apiClient.get('/student/dashboard');
    if (data) return data;
    return {
      student: currentStudent,
      courses: studentCourses,
      schedule: todaySchedule,
    };
  },

  async getAttendance() {
    const data = await apiClient.get('/student/attendance');
    if (data) return data;
    return {
      overall: currentStudent.overallAttendancePct,
      attended: currentStudent.sessionsAttended,
      total: currentStudent.sessionsConducted,
      buffer: currentStudent.safeBufferClasses,
      courses: studentCourses,
    };
  },

  async submitFeedback(feedback) {
    const data = await apiClient.post('/student/feedback', feedback);
    if (data) return data;
    return { success: true, message: 'Academic feedback recorded successfully' };
  },
};
