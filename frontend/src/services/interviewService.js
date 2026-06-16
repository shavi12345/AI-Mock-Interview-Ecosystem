import apiClient from './api';

const transformResponse = (response) => {
    const base = response.data || {};
    const data = base.data ?? base;
    return {
        ...(typeof data === 'object' && data !== null ? data : { payload: data }),
        success: base.success,
        message: base.message,
    };
};

const interviewService = {
    startInterview: async (formData) => {
        try {
            const response = await apiClient.post('/interviews/start', formData);
            return transformResponse(response);
        } catch (error) {
            throw error;
        }
    },

    getInterview: async (id) => {
        try {
            const response = await apiClient.get(`/interviews/${id}`);
            return transformResponse(response);
        } catch (error) {
            throw error;
        }
    },

    submitAnswers: async (id, answers) => {
        try {
            const response = await apiClient.post(`/interviews/${id}/submit`, { answers });
            return transformResponse(response);
        } catch (error) {
            throw error;
        }
    },

    getHistory: async () => {
        try {
            const response = await apiClient.get('/interviews');
            return transformResponse(response);
        } catch (error) {
            throw error;
        }
    },
};

export default interviewService;
