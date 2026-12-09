import React, { createContext, useContext, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { storageService } from '../services/storageService';
import { SAMPLE_ACCOUNTS } from '../api/authApi';
import {
  currentStudent,
  currentFaculty,
  studentCourses,
  initialRoster,
  facultyGradebookLedger,
  todaySchedule,
  localAssets,
} from '../constants/mockData';

const VALID_ROLES = ['student', 'faculty_teacher', 'class_tutor', 'mentor', 'admin'];

const normalizeRole = (roleInput) => {
  if (roleInput === 'faculty') return 'faculty_teacher';
  return VALID_ROLES.includes(roleInput) ? roleInput : 'student';
};

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Persona & Role
  const [persona, setPersona] = useState('student'); // 'student' | 'faculty'
  const [role, setRole] = useState('student'); // 'student' | 'faculty_teacher' | 'class_tutor' | 'mentor' | 'admin'

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitialLaunch, setIsInitialLaunch] = useState(true);

  const toastTimerRef = useRef(null);
  const logoutTimerRef = useRef(null);
  const isLoggingOutRef = useRef(false);

  // Toast
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = useCallback((msg, duration = 3000) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, duration);
  }, []);

  // Restore stored session role metadata on mount (SplashScreen handles authenticated redirect)
  useEffect(() => {
    let isMounted = true;
    const restoreSession = async () => {
      try {
        const stored = await storageService.getSession();
        if (isMounted && stored && stored.token && stored.role) {
          const safeRole = normalizeRole(stored.role);
          if (VALID_ROLES.includes(stored.role) || stored.role === 'faculty') {
            setRole(safeRole);
            setPersona(safeRole === 'student' ? 'student' : 'faculty');
          } else {
            await storageService.clearSession();
          }
        }
      } catch (e) {
        console.warn('Session restoration notice:', e);
      }
    };
    restoreSession();

    return () => {
      isMounted = false;
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (logoutTimerRef.current) clearTimeout(logoutTimerRef.current);
    };
  }, []);

  const login = useCallback((customRoleOrAccount) => {
    let targetAccount = SAMPLE_ACCOUNTS.student;
    let targetRole = 'student';

    if (customRoleOrAccount) {
      if (typeof customRoleOrAccount === 'string') {
        targetRole = normalizeRole(customRoleOrAccount);
        targetAccount = SAMPLE_ACCOUNTS[targetRole] || SAMPLE_ACCOUNTS.student;
      } else if (customRoleOrAccount.role) {
        targetRole = normalizeRole(customRoleOrAccount.role);
        targetAccount = customRoleOrAccount.user || SAMPLE_ACCOUNTS[targetRole] || customRoleOrAccount;
      }
    }

    const now = Date.now();
    const targetPersona = targetRole === 'student' ? 'student' : 'faculty';
    setRole(targetRole);
    setPersona(targetPersona);
    setIsInitialLaunch(false);
    setIsAuthenticated(true);

    storageService.saveSession({
      token: `lumos_jwt_${now}`,
      role: targetRole,
      user: targetAccount,
      expiresAt: now + 30 * 24 * 60 * 60 * 1000,
    });

    showToast(`Signed in as ${targetAccount.name || targetRole}`);
  }, [showToast]);

  // Modals
  const [activeModal, setActiveModal] = useState(null); // 'role' | 'barcode' | 'coeExport' | null

  const setRoleModalVisible = useCallback((val) => setActiveModal(val ? 'role' : null), []);
  const setBarcodeModalVisible = useCallback((val) => setActiveModal(val ? 'barcode' : null), []);
  const setCoeModalVisible = useCallback((val) => setActiveModal(val ? 'coeExport' : null), []);

  // Global loading overlay state
  const [globalLoading, setGlobalLoading] = useState({
    visible: false,
    message: '',
    subtext: '',
  });

  const logout = useCallback(() => {
    if (isLoggingOutRef.current) return;
    isLoggingOutRef.current = true;

    setGlobalLoading({
      visible: true,
      message: 'Signing Out...',
      subtext: 'Securing session credentials',
    });

    if (logoutTimerRef.current) {
      clearTimeout(logoutTimerRef.current);
    }

    logoutTimerRef.current = setTimeout(async () => {
      try {
        await storageService.clearSession();
      } catch (_e) {
        // Proceed with local logout even if storage clear fails
      }
      setIsInitialLaunch(true);
      setIsAuthenticated(false);
      setRole('student');
      setPersona('student');
      setActiveModal(null);
      setGlobalLoading({ visible: false, message: '', subtext: '' });
      isLoggingOutRef.current = false;
      logoutTimerRef.current = null;
      showToast('Signed out from Lumos Workspace');
    }, 650);
  }, [showToast]);

  // Student State
  const [student, setStudent] = useState(currentStudent);
  const [courses, setCourses] = useState(studentCourses);
  const [schedule, setSchedule] = useState(todaySchedule);

  // Duty leaves
  const [dutyLeaves, setDutyLeaves] = useState([
    {
      id: 'DL-891',
      event: 'IEEE Student Conference 2026',
      date: '18 Nov 2026',
      classes: 4,
      status: 'Approved',
      approvedBy: 'HoD Dr. Kuruvilla',
    },
    {
      id: 'DL-874',
      event: 'Inter-College Hackathon Finals',
      date: '04 Nov 2026',
      classes: 6,
      status: 'Approved',
      approvedBy: 'Prof. Antony Varghese',
    },
    {
      id: 'DL-862',
      event: 'University Sports Meet (Badminton)',
      date: '28 Oct 2026',
      classes: 3,
      status: 'Pending Tutor Verification',
      approvedBy: 'Class Tutor',
    },
  ]);

  const addDutyLeave = useCallback((newDl) => {
    setDutyLeaves((prev) => [{ id: `DL-${Math.floor(100 + Math.random() * 900)}`, ...newDl }, ...prev]);
  }, []);

  // Recovery planner pre-fill
  const [recoveryPreset, setRecoveryPreset] = useState({
    conducted: 40,
    attended: 29,
    subjectName: 'Advanced Cloud Computing',
  });

  // Faculty Roster State
  const [roster, setRoster] = useState(initialRoster);
  const [gradebook, setGradebook] = useState(facultyGradebookLedger);

  // Quick Attendance Roster Toggles
  const setStudentRosterStatus = useCallback((studentId, status) => {
    setRoster((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, status } : s))
    );
  }, []);

  const toggleAttendanceStatus = useCallback((studentId, newCode) => {
    const statusMap = { P: 'present', A: 'absent', DL: 'duty_leave' };
    const fullStatus = statusMap[newCode] || 'present';
    setStudentRosterStatus(studentId, fullStatus);
  }, [setStudentRosterStatus]);

  const markAllRosterPresent = useCallback(() => {
    setRoster((prev) => prev.map((s) => ({ ...s, status: 'present' })));
    showToast('All 44 scholars marked Present');
  }, [showToast]);

  const resetRoster = useCallback(() => {
    setRoster(initialRoster);
    showToast('Attendance marks reset to initial session state');
  }, [showToast]);

  // Fast Attendance Mode R-01..R-08
  const [fastRoster, setFastRoster] = useState([
    { roll: 'R-01', status: 'P' },
    { roll: 'R-02', status: 'P' },
    { roll: 'R-03', status: 'A' },
    { roll: 'R-04', status: 'P' },
    { roll: 'R-05', status: 'P' },
    { roll: 'R-06', status: 'P' },
    { roll: 'R-07', status: 'P' },
    { roll: 'R-08', status: 'P' },
  ]);

  const toggleFastRoster = useCallback((index) => {
    setFastRoster((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, status: item.status === 'P' ? 'A' : 'P' } : item
      )
    );
  }, []);

  // Switch persona helper
  const handleRoleSelect = useCallback((newRole) => {
    setRole(newRole);
    if (newRole === 'student') {
      setPersona('student');
    } else {
      setPersona('faculty');
    }
    storageService.setActiveRole(newRole);
    setActiveModal(null);
    showToast(`Switched active identity to ${newRole.replace('_', ' ').toUpperCase()}`);
  }, [showToast]);

  // Normalized Student Profile
  const studentProfile = useMemo(() => ({
    name: student.name || 'Alex Mercer (Student A)',
    rollNo: student.rollNo || '#LUM-2024-042',
    department: 'Dept. of Computer Applications',
    program: student.program || 'Bachelor of Computer Applications (BCA)',
    batch: student.batch || '2023–26',
    section: 'A',
    avatar: student.avatar || localAssets.studentAshwin,
    mentorPhoto: student.mentor?.avatar || localAssets.mentorKuruvilla,
    mentor: student.mentor?.name || 'Dr. A. Kuruvilla (Faculty 01)',
    mentorDept: student.mentor?.title || 'Associate Professor & Research Guide',
  }), [student]);

  // Normalized Attendance Data (170 / 200 = 85.0%)
  const attendanceData = useMemo(() => ({
    overall: student.overallAttendancePct || 85.0,
    attendedPeriods: student.sessionsAttended || 170,
    totalPeriods: student.sessionsConducted || 200,
    buffer: student.safeBufferClasses || 8,
  }), [student]);

  // Normalized Academic Metrics
  const academicMetrics = useMemo(() => ({
    cgpa: student.cumCgpa || 8.65,
    projectedSgpa: student.projSgpa || 8.80,
    classRank: student.classRank || 3,
    creditsEarned: student.creditsCleared || 68,
    totalCredits: student.creditsTotal || 96,
    sgpaTrajectory: [
      { sem: 'Sem I', sgpa: 8.30 },
      { sem: 'Sem II', sgpa: 8.50 },
      { sem: 'Sem III', sgpa: 8.70 },
      { sem: 'Sem IV Proj', sgpa: 8.80 },
    ],
  }), [student]);

  // Normalized Courses
  const normalizedCourses = useMemo(
    () =>
      courses.map((c) => ({
        ...c,
        name: c.name || c.title,
        title: c.title || c.name,
        total: c.total || c.conducted || 40,
        conducted: c.conducted || c.total || 40,
        attended: c.attended || 30,
        attendance: c.attendance || c.attendancePct || 85,
        attendancePct: c.attendancePct || c.attendance || 85,
        classesToReach: c.classesToReach || c.deficitNeeded || 2,
        faculty: c.faculty || 'Prof. Faculty',
      })),
    [courses]
  );

  // Normalized Schedule
  const normalizedSchedule = useMemo(
    () =>
      schedule.map((s, idx) => ({
        ...s,
        time: (s.time || '09:30 AM - 10:45 AM').replace(/â€“/g, '–').replace(/–/g, ' - '),
        code: s.code,
        course: s.title,
        faculty: s.faculty,
        room: s.room,
        type: idx === 1 ? 'Lab' : 'Lecture',
        isLive: s.isLive,
      })),
    [schedule]
  );

  // Normalized Faculty Profile
  const facultyProfile = useMemo(
    () => ({
      name: currentFaculty.name || 'Prof. Antony Varghese',
      designation: 'Associate Professor & Class Tutor',
      department: 'Dept. of Computer Science & Engineering',
      cabin: 'LH-302',
      avatar: currentFaculty.avatar || localAssets.facultyAntony,
    }),
    []
  );

  // Normalized Faculty Roster
  const facultyRoster = useMemo(
    () =>
      roster.map((s) => ({
        id: s.id,
        name: s.name,
        rollNo: s.rollNo,
        avatar: s.avatar,
        attendance: s.attendancePct || 85,
        currentStatus: s.status === 'present' ? 'P' : s.status === 'absent' ? 'A' : 'DL',
      })),
    [roster]
  );

  // Assigned Courses for Faculty
  const assignedCourses = useMemo(
    () => [
      {
        code: 'CS601',
        name: 'Distributed Systems',
        cohort: 'B.Tech CSE S6-A',
        studentsCount: 44,
        avgAttendance: 88.6,
        avgCia: 42.4,
        atRiskCount: 1,
      },
      {
        code: 'CS602L',
        name: 'Cloud Computing Lab',
        cohort: 'B.Tech CSE S6-A',
        studentsCount: 40,
        avgAttendance: 92.5,
        avgCia: 46.8,
        atRiskCount: 0,
      },
      {
        code: 'CS603E',
        name: 'Advanced Algorithms',
        cohort: 'B.Tech CSE S6-B',
        studentsCount: 36,
        avgAttendance: 72.2,
        avgCia: 38.0,
        atRiskCount: 4,
      },
    ],
    []
  );

  // Normalized Gradebook Ledger
  const gradebookLedger = useMemo(
    () =>
      gradebook.map((row) => ({
        ...row,
        projectedGrade: row.grade ? row.grade.replace('Grade ', '') : 'A+',
        total: row.total || Math.round(row.cia1 + row.cia2 + row.assignment),
      })),
    [gradebook]
  );

  const updateStudentMarks = useCallback((studentId, updates) => {
    setGradebook((prev) =>
      prev.map((row) => (row.id === studentId ? { ...row, ...updates } : row))
    );
    showToast('Student marks updated');
  }, [showToast]);

  const contextValue = useMemo(
    () => ({
      persona,
      setPersona,
      role,
      setRole,
      handleRoleSelect,
      isAuthenticated,
      setIsAuthenticated,
      isInitialLaunch,
      setIsInitialLaunch,
      login,
      logout,
      activeModal,
      setActiveModal,
      globalLoading,
      setGlobalLoading,
      roleModalVisible: activeModal === 'role',
      barcodeModalVisible: activeModal === 'barcode',
      coeModalVisible: activeModal === 'coeExport',
      setRoleModalVisible,
      setBarcodeModalVisible,
      setCoeModalVisible,
      toastMessage,
      showToast,
      student,
      setStudent,
      studentProfile,
      attendanceData,
      academicMetrics,
      courses: normalizedCourses,
      setCourses,
      schedule: normalizedSchedule,
      setSchedule,
      dutyLeaves,
      addDutyLeave,
      recoveryPreset,
      setRecoveryPreset,
      roster,
      initialRoster,
      facultyRoster,
      setStudentRosterStatus,
      toggleAttendanceStatus,
      markAllPresent: markAllRosterPresent,
      markAllRosterPresent,
      resetRoster,
      fastRoster,
      toggleFastRoster,
      gradebook: gradebookLedger,
      gradebookLedger,
      setGradebook,
      updateStudentMarks,
      faculty: currentFaculty,
      facultyProfile,
      assignedCourses,
    }),
    [
      persona,
      role,
      handleRoleSelect,
      isAuthenticated,
      isInitialLaunch,
      login,
      logout,
      activeModal,
      globalLoading,
      setRoleModalVisible,
      setBarcodeModalVisible,
      setCoeModalVisible,
      toastMessage,
      showToast,
      student,
      studentProfile,
      attendanceData,
      academicMetrics,
      normalizedCourses,
      normalizedSchedule,
      dutyLeaves,
      addDutyLeave,
      recoveryPreset,
      roster,
      facultyRoster,
      setStudentRosterStatus,
      toggleAttendanceStatus,
      markAllRosterPresent,
      resetRoster,
      fastRoster,
      toggleFastRoster,
      gradebookLedger,
      updateStudentMarks,
      facultyProfile,
      assignedCourses,
    ]
  );

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
