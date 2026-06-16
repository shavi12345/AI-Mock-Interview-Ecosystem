import express from 'express';
import {
    register,
    verifyRegisterOtp,
    login,
    verifyLoginOtp,
    getDevOtp,
    getProfile,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/verify-register-otp', verifyRegisterOtp);
router.post('/login', login);
router.post('/verify-login-otp', verifyLoginOtp);
router.get('/dev-otp', getDevOtp);
router.get('/profile', protect, getProfile);
router.get('/me', protect, getProfile);

export default router;
