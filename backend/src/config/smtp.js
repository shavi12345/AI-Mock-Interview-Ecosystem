import nodemailer from 'nodemailer';

let _transporter = null;
let _isSmtpReady = false;

export const initializeSmtp = async () => {
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!host || !user || !pass) {
        console.warn('⚠️ SMTP_HOST, SMTP_USER, or SMTP_PASS are missing. Email service will be unavailable.');
        _isSmtpReady = false;
        return; // Do not throw, just return
    }

    try {
        const transporter = nodemailer.createTransport({
            host,
            port,
            secure: port === 465,
            auth: { user, pass },
        });

        // Only verify if not in production. In production, we trust the config for startup.
        if (process.env.NODE_ENV !== 'production') {
            await transporter.verify();
            console.log('✅ SMTP connected — ready to send emails');
        } else {
            console.log('ℹ️ SMTP transporter created. Verification skipped in production for faster startup.');
        }

        _transporter = transporter;
        _isSmtpReady = true;
    } catch (error) {
        console.error('❌ SMTP Error during initialization:', error.message);
        _isSmtpReady = false; // Ensure status is false on error
    }
};

export const getSmtpTransporter = () => _transporter;
export const getSmtpStatus = () => _isSmtpReady;