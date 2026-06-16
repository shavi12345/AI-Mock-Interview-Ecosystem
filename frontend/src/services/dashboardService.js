import apiClient from './api';
import { API_ENDPOINTS } from '../constants/config';

const dashboardService = {
    getStats: async () => {
        try {
            const response = await apiClient.get(API_ENDPOINTS.DASHBOARD_STATS);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    getDashboardData: async () => {
        try {
            const response = await apiClient.get(API_ENDPOINTS.DASHBOARD);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
};

export default dashboardService;
