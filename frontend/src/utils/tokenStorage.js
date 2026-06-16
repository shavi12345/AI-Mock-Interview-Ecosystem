import { STORAGE_KEYS } from '../constants/config';
import { getLocalStorage, removeLocalStorage, setLocalStorage } from './helpers';

export const saveAuthData = ({ token, user }) => {
    setLocalStorage(STORAGE_KEYS.TOKEN, token);
    setLocalStorage(STORAGE_KEYS.USER, user);
};

export const getToken = () => getLocalStorage(STORAGE_KEYS.TOKEN);

export const getStoredUser = () => getLocalStorage(STORAGE_KEYS.USER);

export const clearAuthData = () => {
    removeLocalStorage(STORAGE_KEYS.TOKEN);
    removeLocalStorage(STORAGE_KEYS.REFRESH_TOKEN);
    removeLocalStorage(STORAGE_KEYS.USER);
};
