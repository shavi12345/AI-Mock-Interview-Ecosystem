import 'dotenv/config';
import app from './src/app.js';
import connectDB from './src/config/db.js';
import { logger } from './src/utils/logger.js';
import { createSmtpTransport } from './src/config/smtp.js';

const PORT = process.env.PORT || 3000;

connectDB();
await createSmtpTransport(); // ✅ await added

app.listen(PORT, () => {
    logger.success(`Server running on http://localhost:${PORT}`);
    logger.info(`API Base: http://localhost:${PORT}/api`);
    logger.info(`Health Check: http://localhost:${PORT}/api/health`);
    logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
    logger.info('Press Ctrl+C to stop the server');
});