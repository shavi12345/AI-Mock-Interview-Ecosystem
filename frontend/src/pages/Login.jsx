import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { Button, Input, ErrorMessage } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { isValidEmail } from '../utils/helpers';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!isValidEmail(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            setIsLoading(true);
            const data = await login(formData.email, formData.password);

            const navigationState = { email: formData.email };

            if (data?.requiresEmailVerification) {
                if (data?.otp) {
                    navigationState.otp = data.otp;
                    toast.success(`Development OTP: ${data.otp}`);
                }
                toast.success('Verification OTP sent to your email.');
                navigate('/verify-register-otp', { state: navigationState });
                return;
            }

            if (data?.otp) {
                navigationState.otp = data.otp;
                toast.success(`Development OTP: ${data.otp}`);
            }
            toast.success('Login OTP sent to your email.');
            navigate('/verify-login-otp', { state: navigationState });
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Login failed';
            setErrors({ form: errorMessage });
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
            <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Sign In</h2>

                {errors.form && <ErrorMessage message={errors.form} type="error" />}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <Input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                error={!!errors.email}
                                errorMessage={errors.email}
                                className="pl-10"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <Input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                error={!!errors.password}
                                errorMessage={errors.password}
                                className="pl-10"
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                        size="md"
                        loading={isLoading}
                        disabled={isLoading}
                    >
                        Sign In
                    </Button>
                </form>

                <p className="text-center text-gray-600 text-sm mt-6">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
