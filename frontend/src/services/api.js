import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const login = (email, password) => 
  api.post('/users/login', { email, password });

// User API (Admin)
export const createUser = (userData) => 
  api.post('/users/create', userData);

export const getAllUsers = () => 
  api.get('/users/all');

export const getUserAnalytics = (userId, period = 'overall') => 
  api.get(`/users/${userId}/analytics?period=${period}`);

export const getCurrentUser = () => 
  api.get('/users/me');

// Task API
export const createTask = (taskData) => 
  api.post('/tasks', taskData);

export const getTasks = (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  return api.get(`/tasks?${queryString}`);
};

export const getTodayTasks = () => 
  api.get('/tasks/today');

export const updateTask = (id, taskData) => 
  api.put(`/tasks/${id}`, taskData);

export const deleteTask = (id, params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  return api.delete(`/tasks/${id}${queryString ? '?' + queryString : ''}`);
};

export const getTaskAnalytics = (period = 'overall') => 
  api.get(`/tasks/analytics?period=${period}`);

export const getWeeklyCheckbook = (weekStart, weeksCount = 2) => {
  const params = new URLSearchParams();
  if (weekStart) params.append('weekStart', weekStart);
  if (weeksCount) params.append('weeksCount', weeksCount);
  return api.get(`/tasks/weekly-checkbook?${params.toString()}`);
};

// Notification API
export const getNotifications = (read) => {
  const params = read !== undefined ? `?read=${read}` : '';
  return api.get(`/notifications${params}`);
};

export const markNotificationAsRead = (id) => 
  api.put(`/notifications/${id}/read`);

export const markAllNotificationsAsRead = () => 
  api.put('/notifications/read-all');

export const getUnreadCount = () => 
  api.get('/notifications/unread-count');

export default api;

