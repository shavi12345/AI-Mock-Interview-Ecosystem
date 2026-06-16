import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { sendErrorResponse } from '../utils/responseHandler.js';

export const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader?.startsWith('Bearer ')) {
            return sendErrorResponse(res, 401, 'Authorization token is required');
        }

        const token = authHeader.split(' ')[1];
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            return sendErrorResponse(res, 500, 'JWT_SECRET is not configured');
        }

        const decoded = jwt.verify(token, secret);
        const user = await User.findById(decoded.id);

        if (!user) {
            return sendErrorResponse(res, 401, 'User for this token no longer exists');
        }

        req.user = user;
        next();
    } catch (error) {
        sendErrorResponse(res, 401, 'Invalid or expired token', error);
    }
};

export default protect;
