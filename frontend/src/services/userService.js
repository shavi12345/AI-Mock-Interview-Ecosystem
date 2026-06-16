import apiClient from './api';
import { API_ENDPOINTS } from '../constants/config';

const userService = {
    getAllUsers: async (params = {}) => {
        try {
            const response = await apiClient.get(API_ENDPOINTS.USERS, { params });
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    getUserById: async (id) => {
        try {
            const response = await apiClient.get(`${API_ENDPOINTS.USERS}/${id}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    updateUser: async (id, userData) => {
        try {
            const response = await apiClient.put(`${API_ENDPOINTS.USERS}/${id}`, userData);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    deleteUser: async (id) => {
        try {
            const response = await apiClient.delete(`${API_ENDPOINTS.USERS}/${id}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
};

export default userService;
