import { forwardRef } from 'react';

const Input = forwardRef(
    (
        {
            type = 'text',
            placeholder = '',
            error = false,
            errorMessage = '',
            disabled = false,
            className = '',
            label = '',
            ...props
        },
        ref
    ) => {
        const baseStyles =
            'w-full px-4 py-2.5 border-2 rounded-lg transition-all duration-200 font-sans focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent';

        const normalStyles = error
            ? 'border-red-500 bg-red-50'
            : 'border-gray-300 focus:border-primary-600';

        const disabledStyles = disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : '';

        const inputClass = `${baseStyles} ${normalStyles} ${disabledStyles} ${className}`;

        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
                )}
                <input
                    ref={ref}
                    type={type}
                    placeholder={placeholder}
                    disabled={disabled}
                    className={inputClass}
                    {...props}
                />
                {error && errorMessage && (
                    <p className="text-red-600 text-sm mt-1">{errorMessage}</p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
