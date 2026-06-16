import { AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ErrorMessage = ({ message, type = 'error', onClose = null }) => {
    const bgColorMap = {
        error: 'bg-red-50 border-red-200',
        warning: 'bg-yellow-50 border-yellow-200',
        info: 'bg-blue-50 border-blue-200',
    };

    const textColorMap = {
        error: 'text-red-800',
        warning: 'text-yellow-800',
        info: 'text-blue-800',
    };

    const iconColorMap = {
        error: 'text-red-500',
        warning: 'text-yellow-500',
        info: 'text-blue-500',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`${bgColorMap[type]} border rounded-lg p-4 flex items-start gap-3`}
        >
            <AlertCircle className={`${iconColorMap[type]} flex-shrink-0 w-5 h-5 mt-0.5`} />
            <div className="flex-1">
                <p className={`${textColorMap[type]} text-sm font-medium`}>{message}</p>
            </div>
            {onClose && (
                <button
                    onClick={onClose}
                    className={`${textColorMap[type]} hover:opacity-70 transition-opacity flex-shrink-0`}
                >
                    ×
                </button>
            )}
        </motion.div>
    );
};

export default ErrorMessage;
