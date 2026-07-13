// API Configuration
// If running on a physical device, use your computer's local IP address
// For Android emulator use: 10.0.2.2
// For iOS simulator use: localhost
// For physical device, use your computer's WiFi IP (e.g., 192.168.x.x)
// ⚠️ IMPORTANT: Update YOUR_COMPUTER_IP below if the IP changes!

import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Your computer's local IP address (find with `ipconfig` on Windows or `ifconfig` on Mac)
const YOUR_COMPUTER_IP = '192.168.50.110';
const PORT = '3000';

const getBaseUrl = () => {
  if (Platform.OS === 'android' && !Constants.isDevice) {
    return `http://10.0.2.2:${PORT}`; // Android emulator
  }
  if (Platform.OS === 'ios' && !Constants.isDevice) {
    return `http://localhost:${PORT}`; // iOS simulator
  }
  // Physical device or web - use computer's IP
  return `http://${YOUR_COMPUTER_IP}:${PORT}`;
};

export const API_BASE_URL = getBaseUrl();

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/api/auth/login',
  REGISTER: '/api/auth/register',
  PROFILE: '/api/auth/me',

  // Classes
  CLASSES: '/api/classes',
  CLASS_DETAILS: (id: number) => `/api/classes/${id}`,
  ENROLL_CLASS: (id: number) => `/api/classes/${id}/enroll`,
  CLASS_STUDENTS: (id: number) => `/api/classes/${id}/students`,

  // Attendance
  ATTENDANCE: (classId: number) => `/api/attendance/${classId}`,
  ATTENDANCE_SUMMARY: (studentId: number, classId: number) =>
    `/api/attendance/summary/${studentId}/${classId}`,

  // Grades
  GRADES: (classId: number) => `/api/grades/${classId}`,
  GRADE_SUMMARY: (studentId: number, classId: number) =>
    `/api/grades/summary/${studentId}/${classId}`,

  // Health
  HEALTH: '/api/health',
};