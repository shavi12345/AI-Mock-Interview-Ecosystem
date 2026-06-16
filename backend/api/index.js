import mongoose from 'mongoose';
import app from '../src/app.js';
import connectDB from '../src/config/db.js';
import { getSmtpStatus, initializeSmtp } from '../src/config/smtp.js';

const handler = async (req, res) => {
    // Connect to database if not already connected
    if (mongoose.connection.readyState !== 1) {
        await connectDB();
    }
    
    // Initialize SMTP if not ready
    if (!getSmtpStatus()) {
        await initializeSmtp();
    }
    
    return app(req, res);
};

export default handler;
