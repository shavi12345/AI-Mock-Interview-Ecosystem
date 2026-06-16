import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, AlertCircle, HelpCircle, GraduationCap } from 'lucide-react';
import { Button, Loader } from '../components/ui';
import interviewService from '../services/interviewService';
import { formatDistanceToNow } from 'date-fns';

const InterviewFeedback = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [interview, setInterview] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expandedQ, setExpandedQ] = useState(0); // Index of expanded question details

    useEffect(() => {
        const fetchFeedback = async () => {
            try {
                setLoading(true);
                const response = await interviewService.getInterview(id);
                if (response.success && response.interview.status === 'completed') {
                    setInterview(response.interview);
                } else if (response.interview?.status === 'pending') {
                    // Redirect to resume if pending
                    navigate(`/interview-session/${id}`);
                } else {
                    setError('Feedback report not found.');
                }
            } catch (err) {
                console.error('Error fetching feedback:', err);
                setError('Failed to load feedback report.');
            } finally {
                setLoading(false);
            }
        };

        fetchFeedback();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader size="lg" className="mx-auto text-primary-600 mb-4" />
                    <p className="text-gray-600 font-medium">Assembling scorecard metrics...</p>
                </div>
            </div>
        );
    }

    if (error || !interview) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="text-center p-8 bg-white border border-gray-100 rounded-2xl max-w-md shadow-sm">
                    <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Error</h2>
                    <p className="text-gray-500 mb-6">{error || 'Feedback details could not be loaded.'}</p>
                    <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
                </div>
            </div>
        );
    }

    const { jobTitle, experienceLevel, overallScore, suggestions, questions, createdAt } = interview;

    // SVG Circular Score Ring configuration
    const radius = 50;
    const strokeWidth = 10;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (overallScore / 100) * circumference;

    // Core color class based on score
    const getScoreColor = (score) => {
        if (score >= 80) return 'text-emerald-500 border-emerald-100 bg-emerald-50';
        if (score >= 60) return 'text-amber-500 border-amber-100 bg-amber-50';
        return 'text-rose-500 border-rose-100 bg-rose-50';
    };

    const getStrokeColor = (score) => {
        if (score >= 80) return '#10b981'; // Emerald
        if (score >= 60) return '#f59e0b'; // Amber
        return '#f43f5e'; // Rose
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 text-gray-800">
            <div className="max-w-5xl mx-auto">
                {/* Back Button */}
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold mb-8 transition"
                >
                    <ArrowLeft className="w-5 h-5" />
                    Back to Dashboard
                </button>

                {/* Score Summary Card */}
                <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-center gap-8 justify-between">
                    <div className="flex-1 text-center md:text-left">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                            Graded scorecard
                        </span>
                        <h1 className="text-3xl font-extrabold text-gray-900 mt-3">{jobTitle}</h1>
                        <p className="text-gray-500 mt-1">{experienceLevel} Level Interview</p>
                        <div className="text-xs text-gray-400 mt-3">
                            Completed {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
                        </div>
                    </div>

                    {/* SVG Score Circle */}
                    <div className="relative flex flex-col items-center justify-center flex-shrink-0">
                        <svg className="w-32 h-32 transform -rotate-90">
                            <circle
                                cx="64"
                                cy="64"
                                r={radius}
                                stroke="#f3f4f6"
                                strokeWidth={strokeWidth}
                                fill="transparent"
                            />
                            <motion.circle
                                cx="64"
                                cy="64"
                                r={radius}
                                stroke={getStrokeColor(overallScore)}
                                strokeWidth={strokeWidth}
                                fill="transparent"
                                strokeDasharray={circumference}
                                initial={{ strokeDashoffset: circumference }}
                                animate={{ strokeDashoffset }}
                                transition={{ duration: 1, ease: 'easeOut' }}
                            />
                        </svg>
                        <div className="absolute flex flex-col items-center justify-center">
                            <span className="text-3xl font-black text-gray-900 leading-none">{overallScore}%</span>
                            <span className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 mt-1">Grade</span>
                        </div>
                    </div>
                </div>

                {/* General Suggestions Card */}
                <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-6 sm:p-8 mb-8">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4">
                        <GraduationCap className="w-6 h-6 text-primary-500" />
                        AI Focus Suggestions
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-sm bg-gray-50 border border-gray-100 p-4 rounded-2xl">
                        {suggestions}
                    </p>
                </div>

                {/* Individual Question Grids */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Questions List Sidebar */}
                    <div className="lg:col-span-1 space-y-3">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Questions Breakdown</h3>
                        {questions.map((q, idx) => (
                            <button
                                key={idx}
                                onClick={() => setExpandedQ(idx)}
                                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-3 ${
                                    expandedQ === idx
                                        ? 'bg-primary-600 text-white border-primary-600 shadow-md'
                                        : 'bg-white border-gray-100 hover:border-gray-300'
                                }`}
                            >
                                <div className="flex-1 min-w-0">
                                    <div className="text-xs uppercase font-extrabold opacity-75">Question {idx + 1}</div>
                                    <div className="text-sm font-bold truncate mt-1">{q.question}</div>
                                </div>
                                <span className={`text-xs font-black px-2.5 py-1 rounded-lg ${
                                    expandedQ === idx
                                        ? 'bg-primary-700 text-white'
                                        : getScoreColor(q.score)
                                }`}>
                                    {q.score}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Question Feedback Detail Frame */}
                    <div className="lg:col-span-2">
                        <AnimatePresence mode="wait">
                            {expandedQ !== null && (
                                <motion.div
                                    key={expandedQ}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="bg-white border border-gray-100 rounded-3xl shadow-sm p-6 sm:p-8 space-y-6"
                                >
                                    {/* Question */}
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Question {expandedQ + 1}</h4>
                                        <p className="text-lg font-bold text-gray-900 leading-relaxed">{questions[expandedQ].question}</p>
                                    </div>

                                    {/* Answer */}
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Your Answer</h4>
                                        <div className="bg-gray-50 border border-gray-100 p-4 rounded-2xl text-gray-700 text-sm whitespace-pre-wrap leading-relaxed">
                                            {questions[expandedQ].userAnswer || (
                                                <span className="text-gray-400 italic">No answer was provided for this question.</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Critique */}
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">AI Critique & Feedback</h4>
                                        <div className="bg-indigo-50/50 border border-indigo-100/50 p-4 rounded-2xl text-gray-700 text-sm leading-relaxed flex items-start gap-3">
                                            <GraduationCap className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <p className="font-semibold text-indigo-900 mb-1">Critique Breakdown</p>
                                                <p className="text-indigo-950">{questions[expandedQ].feedback}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Model Answer */}
                                    {questions[expandedQ].modelAnswer && (
                                        <div>
                                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Model Answer Reference</h4>
                                            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl text-emerald-950 text-sm leading-relaxed flex items-start gap-3">
                                                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <p className="font-semibold text-emerald-900 mb-1">Recommended Response structure</p>
                                                    <p>{questions[expandedQ].modelAnswer}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Retake Button */}
                <div className="mt-12 flex justify-center">
                    <Link to="/new-interview">
                        <Button size="lg" className="bg-primary-600 hover:bg-primary-700 shadow-md">
                            Start Another Mock Session
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default InterviewFeedback;
