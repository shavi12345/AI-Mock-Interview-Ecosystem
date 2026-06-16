import { forwardRef } from 'react';

const Button = forwardRef(
    (
        {
            children,
            variant = 'primary',
            size = 'md',
            disabled = false,
            loading = false,
            className = '',
            ...props
        },
        ref
    ) => {
        const baseStyles =
            'font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 font-sans';

        const variants = {
            primary: 'bg-primary-600 hover:bg-primary-700 text-white disabled:bg-gray-400',
            secondary: 'bg-secondary-600 hover:bg-secondary-700 text-white disabled:bg-gray-400',
            outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 disabled:opacity-50',
            ghost: 'text-primary-600 hover:bg-primary-50 disabled:opacity-50',
            danger: 'bg-red-600 hover:bg-red-700 text-white disabled:bg-gray-400',
        };

        const sizes = {
            sm: 'px-3 py-1.5 text-sm',
            md: 'px-4 py-2 text-base',
            lg: 'px-6 py-3 text-lg',
            xl: 'px-8 py-4 text-xl',
        };

        const buttonClass = `${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'
            } ${className}`;

        return (
            <button ref={ref} disabled={disabled || loading} className={buttonClass} {...props}>
                {loading ? (
                    <>
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                        {children}
                    </>
                ) : (
                    children
                )}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
