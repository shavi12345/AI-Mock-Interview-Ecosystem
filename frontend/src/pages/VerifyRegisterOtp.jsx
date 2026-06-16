import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { KeyRound, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button, Input, ErrorMessage } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { isValidEmail } from '../utils/helpers';

const VerifyRegisterOtp = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { verifyRegisterOtp } = useAuth();
    const [formData, setFormData] = useState({
        email: location.state?.email || '',
        otp: location.state?.otp || '',
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const nextErrors = {};
        if (!formData.email || !isValidEmail(formData.email)) nextErrors.email = 'Valid email is required';
        if (!formData.otp || formData.otp.length !== 6) nextErrors.otp = 'Enter the 6-digit OTP';
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length) return;

        try {
            setIsLoading(true);
            await verifyRegisterOtp(formData.email, formData.otp);
            toast.success('Email verified successfully!');
            navigate('/dashboard');
        } catch (error) {
            const message = error.response?.data?.message || 'OTP verification failed';
            setErrors({ form: message });
            toast.error(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
            <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Verify Email</h2>
                {errors.form && <ErrorMessage message={errors.form} type="error" />}
                {location.state?.otp && (
                    <div className="mb-6 rounded-lg border border-yellow-300 bg-yellow-50 p-4 text-sm text-yellow-900">
                        <p className="font-semibold">Development OTP</p>
                        <p className="mt-2">Use this OTP to verify your email:</p>
                        <p className="mt-2 text-lg font-bold">{location.state.otp}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <Input name="email" type="email" value={formData.email} onChange={handleChange} error={!!errors.email} errorMessage={errors.email} className="pl-10" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">OTP</label>
                        <div className="relative">
                            <KeyRound className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                            <Input name="otp" value={formData.otp} onChange={handleChange} placeholder="Enter 6-digit OTP" maxLength={6} error={!!errors.otp} errorMessage={errors.otp} className="pl-10" />
                        </div>
                    </div>
                    <Button type="submit" className="w-full" loading={isLoading} disabled={isLoading}>
                        Verify Account
                    </Button>
                </form>

                <p className="text-center text-gray-600 text-sm mt-6">
                    Already verified? <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default VerifyRegisterOtp;
