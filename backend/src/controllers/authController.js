import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { sendResponse, sendErrorResponse } from '../utils/responseHandler.js';
import { generateOtp, getOtpExpiryDate } from '../utils/generateOtp.js';
import { generateToken } from '../utils/generateToken.js';
import { sendOtpEmail } from '../utils/sendEmail.js';

const devOtpStore = new Map();

const buildAuthResponse = user => ({
    user,
    token: generateToken(user._id),
});

const setAndSendOtp = async (user, purpose) => {
    const otp = generateOtp();
    user.otp = await bcrypt.hash(otp, 12);
    user.otpExpiresAt = getOtpExpiryDate();
    await user.save();

    try {
        await sendOtpEmail({
            to: user.email,
            name: user.name,
            otp,
            purpose,
        });
    } catch (error) {
        console.error('Failed to send OTP email:', error.message);
        if (process.env.NODE_ENV === 'production') {
            throw error;
        }
        console.warn(`Development fallback OTP for ${purpose}: ${otp}`);
    }

    if (process.env.NODE_ENV !== 'production') {
        devOtpStore.set(user.email, otp);
    }

    return otp;
};

const verifyUserOtp = async ({ email, otp, requireVerifiedUser = false }) => {
    const user = await User.findOne({ email }).select('+otp +otpExpiresAt');

    if (!user) {
        return { error: 'User not found' };
    }

    if (requireVerifiedUser && !user.isEmailVerified) {
        return { error: 'Please verify your email before login' };
    }

    if (!user.otp || !user.otpExpiresAt) {
        return { error: 'OTP not found. Please request a new OTP' };
    }

    if (user.otpExpiresAt < new Date()) {
        return { error: 'OTP has expired. Please request a new OTP' };
    }

    const isOtpValid = await user.compareOtp(otp);

    if (!isOtpValid) {
        return { error: 'Invalid OTP' };
    }

    user.otp = undefined;
    user.otpExpiresAt = undefined;

    if (process.env.NODE_ENV !== 'production') {
        devOtpStore.delete(email);
    }

    return { user };
};

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return sendErrorResponse(res, 400, 'Name, email, and password are required');
        }

        if (password.length < 6) {
            return sendErrorResponse(res, 400, 'Password must be at least 6 characters long');
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return sendErrorResponse(res, 409, 'A user with this email already exists');
        }

        const user = new User({
            name,
            email,
            password,
            isEmailVerified: false,
        });

        const otp = await setAndSendOtp(user, 'Register');

        sendResponse(res, 201, true, 'Registration OTP sent to email', {
            email: user.email,
            ...(process.env.NODE_ENV !== 'production' && { otp }),
        });
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to register user', error);
    }
};

export const verifyRegisterOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return sendErrorResponse(res, 400, 'Email and OTP are required');
        }

        const { user, error } = await verifyUserOtp({ email, otp });

        if (error) {
            return sendErrorResponse(res, 400, error);
        }

        user.isEmailVerified = true;
        await user.save();

        sendResponse(res, 200, true, 'Email verified successfully', buildAuthResponse(user));
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to verify registration OTP', error);
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return sendErrorResponse(res, 400, 'Email and password are required');
        }

        const user = await User.findOne({ email }).select('+password');

        if (!user || !(await user.comparePassword(password))) {
            return sendErrorResponse(res, 401, 'Invalid email or password');
        }

        if (!user.isEmailVerified) {
            const otp = await setAndSendOtp(user, 'Register');

            return sendResponse(res, 200, true, 'Please verify your email. Verification OTP sent to email', {
                email: user.email,
                requiresEmailVerification: true,
                ...(process.env.NODE_ENV !== 'production' && { otp }),
            });
        }

        const otp = await setAndSendOtp(user, 'Login');

        sendResponse(res, 200, true, 'Login OTP sent to email', {
            email: user.email,
            ...(process.env.NODE_ENV !== 'production' && { otp }),
        });
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to log in user', error);
    }
};

export const verifyLoginOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return sendErrorResponse(res, 400, 'Email and OTP are required');
        }

        const { user, error } = await verifyUserOtp({
            email,
            otp,
            requireVerifiedUser: true,
        });

        if (error) {
            return sendErrorResponse(res, 400, error);
        }

        await user.save();

        sendResponse(res, 200, true, 'User logged in successfully', buildAuthResponse(user));
    } catch (error) {
        sendErrorResponse(res, 500, 'Failed to verify login OTP', error);
    }
};

export const getProfile = async (req, res) => {
    sendResponse(res, 200, true, 'Profile fetched successfully', req.user);
};

export const getDevOtp = async (req, res) => {
    if (process.env.NODE_ENV === 'production') {
        return sendErrorResponse(res, 403, 'Developer OTP retrieval is not allowed in production');
    }

    let email = req.query.email;

    if (!email) {
        return sendErrorResponse(res, 400, 'Email query parameter is required');
    }

    if (typeof email === 'string') {
        email = email.replace(/ /g, '+');
    }

    const otp = devOtpStore.get(email);

    if (!otp) {
        return sendErrorResponse(res, 404, 'No OTP found for this email or it has already been verified');
    }

    sendResponse(res, 200, true, 'Development OTP retrieved', { email, otp });
};
