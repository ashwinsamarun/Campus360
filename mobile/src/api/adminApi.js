/**
 * Lumos Administrator API Service
 */
import { apiClient } from './apiClient';

export const adminApi = {
  async getOverview() {
    const data = await apiClient.get('/admin/overview');
    if (data) return data;
    return {
      activeStudents: 1420,
      activeFaculty: 86,
      classesCount: 28,
      coursesCount: 142,
      curriculumScheme: 'Autonomous CBCS 2024-26',
      coeMilestone: 'Odd Semester Mid-Term Entry Locked',
      systemHealth: '100% Operational',
    };
  },

  async getActivityLogs() {
    const data = await apiClient.get('/admin/logs');
    if (data) return data;
    return [
      { id: '1', action: 'CIA 1 Mark Entry Locked', user: 'Office of CoE', time: '10 mins ago', type: 'coe' },
      { id: '2', action: 'Attendance Quorum Transmitted (CS601)', user: 'Prof. Antony Varghese', time: '42 mins ago', type: 'attd' },
      { id: '3', action: 'FIDO2 Passkey Registered', user: 'Ashwin Varma (RCSS-23-408)', time: '2 hours ago', type: 'security' },
      { id: '4', action: 'Duty Leave Approved (DL-891)', user: 'Dr. Abraham Kuruvilla', time: '4 hours ago', type: 'approval' },
    ];
  },
};
