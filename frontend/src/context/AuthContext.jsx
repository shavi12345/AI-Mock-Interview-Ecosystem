import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import { setLocalStorage } from '../utils/helpers';
import { clearAuthData, getStoredUser, getToken } from '../utils/tokenStorage';
import { STORAGE_KEYS } from '../constants/config';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Initialize auth state from localStorage
    useEffect(() => {
        const storedUser = getStoredUser();
        const token = getToken();

        if (token && storedUser) {
            setUser(storedUser);
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await authService.login(email, password);
            return data;
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (userData) => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await authService.register(userData);
            return data;
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const verifyRegisterOtp = async (email, otp) => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await authService.verifyRegisterOtp(email, otp);
            setUser(data.user);
            setIsAuthenticated(true);
            return data;
        } catch (err) {
            setError(err.response?.data?.message || 'OTP verification failed');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const verifyLoginOtp = async (email, otp) => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await authService.verifyLoginOtp(email, otp);
            setUser(data.user);
            setIsAuthenticated(true);
            return data;
        } catch (err) {
            setError(err.response?.data?.message || 'OTP verification failed');
            throw err;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        try {
            setIsLoading(true);
            await authService.logout();
            setUser(null);
            setIsAuthenticated(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Logout failed');
        } finally {
            clearAuthData();
            setIsLoading(false);
        }
    };

    const updateUser = (userData) => {
        setUser(userData);
        setLocalStorage(STORAGE_KEYS.USER, userData);
    };

    const value = {
        user,
        isAuthenticated,
        isLoading,
        error,
        login,
        register,
        verifyRegisterOtp,
        verifyLoginOtp,
        logout,
        updateUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};
