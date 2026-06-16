// Response handler utility for consistent API responses
export const sendResponse = (res, statusCode, success, message, data = null) => {
    return res.status(statusCode).json({
        success,
        message,
        data,
        timestamp: new Date().toISOString(),
    });
};

// Error response handler
export const sendErrorResponse = (res, statusCode, message, error = null) => {
    return res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === 'development' && { error: error?.message }),
        timestamp: new Date().toISOString(),
    });
};
