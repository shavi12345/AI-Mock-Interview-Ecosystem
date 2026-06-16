import apiClient from './api';
import { API_ENDPOINTS, STORAGE_KEYS } from '../constants/config';
import { clearAuthData, saveAuthData } from '../utils/tokenStorage';
import { setLocalStorage } from '../utils/helpers';

const authService = {
    login: async (email, password) => {
        try {
            const response = await apiClient.post(API_ENDPOINTS.LOGIN, {
                email,
                password,
            });

            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    register: async (userData) => {
        try {
            const response = await apiClient.post(API_ENDPOINTS.REGISTER, userData);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    logout: async () => {
        try {
            await apiClient.post(API_ENDPOINTS.LOGOUT);
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            clearAuthData();
        }
    },

    verifyRegisterOtp: async (email, otp) => {
        const response = await apiClient.post(API_ENDPOINTS.VERIFY_REGISTER_OTP, { email, otp });
        saveAuthData(response.data.data);
        return response.data.data;
    },

    verifyLoginOtp: async (email, otp) => {
        const response = await apiClient.post(API_ENDPOINTS.VERIFY_LOGIN_OTP, { email, otp });
        saveAuthData(response.data.data);
        return response.data.data;
    },

    getCurrentUser: async () => {
        try {
            const response = await apiClient.get(API_ENDPOINTS.ME);
            return response.data.data;
        } catch (error) {
            throw error;
        }
    },

    updateProfile: async (userData) => {
        try {
            const response = await apiClient.put(API_ENDPOINTS.USER_PROFILE, userData);
            const user = response.data.data?.user || response.data.user;
            setLocalStorage(STORAGE_KEYS.USER, user);
            return user;
        } catch (error) {
            throw error;
        }
    },
};

export default authService;
