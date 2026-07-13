import { API_BASE_URL } from './config';

// Token management
let authToken: string | null = null;

export const setAuthToken = (token: string | null) => {
  authToken = token;
};

export const getAuthToken = (): string | null => {
  return authToken;
};

// Generic fetch wrapper
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  try {
    // Create an AbortController with a 5-second timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Request failed');
    }

    return data as T;
  } catch (error) {
    if (error instanceof TypeError && error.message === 'Network request failed') {
      throw new Error('Cannot connect to server. Make sure the backend is running on port 3000.');
    }
    throw error;
  }
}

// API methods
export const api = {
  // GET request
  get: <T>(endpoint: string) => request<T>(endpoint, { method: 'GET' }),

  // POST request
  post: <T>(endpoint: string, body: any) =>
    request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  // PUT request
  put: <T>(endpoint: string, body: any) =>
    request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  // DELETE request
  delete: <T>(endpoint: string) => request<T>(endpoint, { method: 'DELETE' }),
};

// ─── Auth API ────────────────────────────────────────────────
export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ message: string; token: string; user: any }>('/api/auth/login', { email, password }),

  register: (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role?: string;
    studentId?: string;
  }) => api.post<{ message: string; token: string; user: any }>('/api/auth/register', data),

  getProfile: () => api.get<{ user: any }>('/api/auth/me'),
};

// ─── Classes API ─────────────────────────────────────────────
export const classesApi = {
  getAll: () => api.get<{ classes: any[] }>('/api/classes'),

  getById: (id: number) => api.get<{ class: any }>(`/api/classes/${id}`),

  create: (data: {
    classCode: string;
    className: string;
    description?: string;
    section?: string;
    academicYear?: string;
    semester?: string;
    schedule?: string;
    room?: string;
  }) => api.post<{ message: string; class: any }>('/api/classes', data),

  enroll: (classId: number, studentId?: number) =>
    api.post<{ message: string }>(`/api/classes/${classId}/enroll`, { studentId }),

  getStudents: (classId: number) =>
    api.get<{ students: any[] }>(`/api/classes/${classId}/students`),
};

// ─── Attendance API ─────────────────────────────────────────
export const attendanceApi = {
  getByClass: (classId: number, date?: string) => {
    const query = date ? `?date=${date}` : '';
    return api.get<{ attendance: any[] }>(`/api/attendance/${classId}${query}`);
  },

  mark: (classId: number, records: { studentId: number; status: string; date: string; timeIn?: string; timeOut?: string; remarks?: string }[]) =>
    api.post<{ message: string; count: number }>(`/api/attendance/${classId}`, { records }),

  getSummary: (studentId: number, classId: number) =>
    api.get<{ summary: any }>(`/api/attendance/summary/${studentId}/${classId}`),
};

// ─── Grades API ─────────────────────────────────────────────
export const gradesApi = {
  getByClass: (classId: number, studentId?: number) => {
    const query = studentId ? `?studentId=${studentId}` : '';
    return api.get<{ grades: any[] }>(`/api/grades/${classId}${query}`);
  },

  add: (classId: number, data: { studentId: number; gradeType: string; gradeName: string; score: number; maxScore?: number }) =>
    api.post<{ message: string; grade: any }>(`/api/grades/${classId}`, data),

  getSummary: (studentId: number, classId: number) =>
    api.get<{ summary: any }>(`/api/grades/summary/${studentId}/${classId}`),
};

// ─── Health Check ────────────────────────────────────────────
export const healthApi = {
  check: () => api.get<{ status: string; message: string; timestamp: string }>('/api/health'),
};