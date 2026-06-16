import { createBrowserRouter } from 'react-router-dom';
import AppLayout from '../App';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import VerifyRegisterOtp from '../pages/VerifyRegisterOtp';
import VerifyLoginOtp from '../pages/VerifyLoginOtp';
import Dashboard from '../pages/Dashboard';
import NewInterview from '../pages/NewInterview';
import InterviewSession from '../pages/InterviewSession';
import InterviewFeedback from '../pages/InterviewFeedback';
import QuestionLibrary from '../pages/QuestionLibrary';
import Roadmap from '../pages/Roadmap';
import NotFound from '../pages/NotFound';
import { ProtectedRoute } from '../components/common';

const routes = createBrowserRouter([
    {
        path: '/',
        element: <AppLayout />,
        errorElement: <NotFound />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'login',
                element: <Login />,
            },
            {
                path: 'register',
                element: <Register />,
            },
            {
                path: 'library',
                element: <QuestionLibrary />,
            },
            {
                path: 'roadmap',
                element: <Roadmap />,
            },
            {
                path: 'verify-register-otp',
                element: <VerifyRegisterOtp />,
            },
            {
                path: 'verify-login-otp',
                element: <VerifyLoginOtp />,
            },
            {
                path: 'dashboard',
                element: (
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'new-interview',
                element: (
                    <ProtectedRoute>
                        <NewInterview />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'interview-session/:id',
                element: (
                    <ProtectedRoute>
                        <InterviewSession />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'interview/:id',
                element: (
                    <ProtectedRoute>
                        <InterviewFeedback />
                    </ProtectedRoute>
                ),
            },
            {
                path: '*',
                element: <NotFound />,
            },
        ],
    },
]);

export default routes;
