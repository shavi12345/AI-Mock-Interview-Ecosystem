import { getSmtpTransporter, getSmtpStatus } from '../config/smtp.js';

export const sendEmail = async ({ to, subject, html, text }) => {
    if (!getSmtpStatus()) {
        throw new Error('Email service is not configured.');
    }

    const transporter = getSmtpTransporter();
    const from = process.env.SMTP_FROM || process.env.SMTP_USER;

    try {
        const info = await transporter.sendMail({
            from,
            to,
            subject,
            html,
            text,
        });
        return info;
    } catch (error) {
        console.error('❌ Error sending email:', error.message);
        throw new Error('Failed to send email. Please try again later.');
    }
};

export const sendOtpEmail = async ({ to, name, otp, purpose }) => {
    const appName = process.env.VITE_APP_NAME || 'AI Mock Interview';
    const subject = `${appName} ${purpose} OTP`;
    const text = `Hi ${name}, your ${purpose.toLowerCase()} OTP is ${otp}. It expires in ${process.env.OTP_EXPIRES_IN_MINUTES || 10} minutes.`;
    const html = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2>${purpose} OTP</h2>
            <p>Hi ${name},</p>
            <p>Your OTP is:</p>
            <p style="font-size: 28px; font-weight: 700; letter-spacing: 4px;">${otp}</p>
            <p>This OTP expires in ${process.env.OTP_EXPIRES_IN_MINUTES || 10} minutes.</p>
            <p>If you did not request this, you can ignore this email.</p>
        </div>
    `;

    return sendEmail({ to, subject, text, html });
};
