// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
export const API_TIMEOUT = 30000; // 30 seconds
export const MAX_RETRIES = 3;

// App Configuration
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'MyApp';
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0';

// Local Storage Keys
export const STORAGE_KEYS = {
    TOKEN: 'auth_token',
    REFRESH_TOKEN: 'refresh_token',
    USER: 'user_data',
    PREFERENCES: 'user_preferences',
};

// API Endpoints
export const API_ENDPOINTS = {
    // Auth
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    VERIFY_REGISTER_OTP: '/auth/verify-register-otp',
    VERIFY_LOGIN_OTP: '/auth/verify-login-otp',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/profile',

    // Users
    USERS: '/users',
    USER_PROFILE: '/users/profile',

    // Dashboard
    DASHBOARD: '/dashboard',
    DASHBOARD_STATS: '/dashboard/stats',
};

// HTTP Status Codes
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500,
};

// Route Paths
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    VERIFY_REGISTER_OTP: '/verify-register-otp',
    VERIFY_LOGIN_OTP: '/verify-login-otp',
    DASHBOARD: '/dashboard',
    NOT_FOUND: '*',
};

// Toast Messages
export const TOAST_MESSAGES = {
    SUCCESS: {
        LOGIN: 'Successfully logged in!',
        LOGOUT: 'Successfully logged out!',
        REGISTER: 'Registration successful! Please login.',
        UPDATE: 'Successfully updated!',
    },
    ERROR: {
        LOGIN: 'Login failed. Please try again.',
        LOGOUT: 'Logout failed. Please try again.',
        REGISTER: 'Registration failed. Please try again.',
        NETWORK: 'Network error. Please check your connection.',
    },
};
