export const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

export const getOtpExpiryDate = () => {
    const minutes = Number(process.env.OTP_EXPIRES_IN_MINUTES || 10);
    return new Date(Date.now() + minutes * 60 * 1000);
};
