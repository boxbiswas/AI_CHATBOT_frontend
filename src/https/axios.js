import axios from 'axios';

// Axios instance configured for Express API
const api = axios.create({
  baseURL: import.meta.env?.VITE_API_URL || 'http://localhost:3000',
  withCredentials: true,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const STATUS_FALLBACK_MESSAGES = Object.freeze({
  400: 'Invalid request. Please check your input.',
  401: 'Your session has expired. Please sign in again.',
  403: 'You do not have permission to perform this action.',
  404: 'Requested resource was not found.',
  409: 'This resource already exists.',
  429: 'Too many requests. Please wait a moment and try again.',
  500: 'An unexpected server error occurred. Please try again.',
  503: 'Service is temporarily unavailable. Please try again shortly.',
});

// Attach Authorization Bearer token from localStorage to outgoing requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Normalize HTTP & network failures and clear expired sessions on 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      error.response = {
        status: 503,
        data: {
          success: false,
          message:
            error.code === 'ECONNABORTED'
              ? 'Request timed out. Please try again.'
              : 'Unable to reach the server. Check your connection.',
        },
      };
      return Promise.reject(error);
    }

    const { status, data } = error.response;
    if (!data?.message) {
      error.response.data = {
        ...(data || {}),
        success: false,
        message: STATUS_FALLBACK_MESSAGES[status] || 'Request failed. Please try again.',
      };
    }

    if (status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;
