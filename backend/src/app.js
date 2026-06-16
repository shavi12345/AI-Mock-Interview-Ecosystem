import express from 'express';
import 'dotenv/config';
import { setupCORS } from './middleware/corsMiddleware.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { configureCloudinary } from './config/cloudinary.js';
import testRoutes from './routes/testRoutes.js';
import authRoutes from './routes/authRoutes.js';
import interviewRoutes from './routes/interviewRoutes.js';
import { logger } from './utils/logger.js';

const app = express();

// ==================== MIDDLEWARE ====================
// CORS Setup
setupCORS(app);

// JSON body parser
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Configure Cloudinary
configureCloudinary();

// ==================== ROUTES ====================
// API routes
app.use('/api', testRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/interviews', interviewRoutes);

// API root route
app.get('/api', (req, res) => {
    res.json({
        success: true,
        message: 'API root is available. Use /api/health or /api/auth/...',
        endpoints: {
            health: '/api/health',
            auth: {
                register: 'POST /api/auth/register',
                verifyRegisterOtp: 'POST /api/auth/verify-register-otp',
                login: 'POST /api/auth/login',
                verifyLoginOtp: 'POST /api/auth/verify-login-otp',
                profile: 'GET /api/auth/profile',
            },
            testItems: {
                getAll: 'GET /api/test-items',
                create: 'POST /api/test-items',
                getById: 'GET /api/test-items/:id',
                update: 'PUT /api/test-items/:id',
                delete: 'DELETE /api/test-items/:id',
            },
        },
    });
});

// Home route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'AI Mock Interview Backend API',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            auth: {
                register: 'POST /api/auth/register',
                verifyRegisterOtp: 'POST /api/auth/verify-register-otp',
                login: 'POST /api/auth/login',
                verifyLoginOtp: 'POST /api/auth/verify-login-otp',
                profile: 'GET /api/auth/profile',
            },
            testItems: {
                getAll: 'GET /api/test-items',
                create: 'POST /api/test-items',
                getById: 'GET /api/test-items/:id',
                update: 'PUT /api/test-items/:id',
                delete: 'DELETE /api/test-items/:id',
            },
        },
    });
});

// ==================== ERROR HANDLING ====================
// 404 Handler
app.use(notFoundHandler);

// Global error handler (must be last)
app.use(errorHandler);

export default app;
