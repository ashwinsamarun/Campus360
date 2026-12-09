/**
 * Lumos Mentor API Service
 */
import { apiClient } from './apiClient';
import { initialRoster } from '../constants/mockData';

export const mentorApi = {
  async getMentorDashboard() {
    const data = await apiClient.get('/mentor/dashboard');
    if (data) return data;
    return {
      mentorName: 'Dr. Abraham Kuruvilla',
      designation: 'Associate Professor & Research Guide',
      department: 'Dept of Computer Applications',
      totalMentees: 18,
      scheduledSessions: 3,
      atRiskMentees: 2,
    };
  },

  async getMentees() {
    const data = await apiClient.get('/mentor/mentees');
    if (data) return data;
    return initialRoster.slice(0, 8).map((student, idx) => ({
      ...student,
      mentoringStatus: idx === 2 ? 'Remedial Intervention' : idx === 3 ? 'Review Scheduled' : 'On Track',
      lastSession: '14 Oct 2026',
      cgpa: (8.2 + idx * 0.15).toFixed(2),
      actionPlan: idx === 2 ? 'DSA Problem Solving clinic assigned' : 'Continue current momentum',
    }));
  },

  async logSession(sessionRecord) {
    const data = await apiClient.post('/mentor/sessions', sessionRecord);
    if (data) return data;
    return { success: true, message: 'Mentoring session notes recorded and shared with Tutor' };
  },
};
