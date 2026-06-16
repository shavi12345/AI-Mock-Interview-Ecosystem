import { getSmtpStatus } from '../config/smtp.js';

export const getHealthStatus = (req, res) => {
    const emailServiceStatus = getSmtpStatus() ? 'configured' : 'not_configured';

    // You might also want to check MongoDB connection status here
    // Example: const mongoStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';

    res.status(200).json({
        success: true,
        message: 'Backend is running',
        environment: process.env.NODE_ENV || 'development',
        emailService: emailServiceStatus,
    });
};