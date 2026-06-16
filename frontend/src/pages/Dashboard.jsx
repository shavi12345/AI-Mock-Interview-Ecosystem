import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Activity,
    AlertCircle,
    Award,
    BookOpen,
    CheckCircle2,
    Clock,
    Code2,
    HelpCircle,
    Play,
    Sparkles,
    Target,
    TrendingUp,
    Volume2,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import { Button, Loader } from '../components/ui';
import interviewService from '../services/interviewService';

const getScoreClass = (score = 0) => {
    if (score >= 80) return 'bg-emerald-500/15 text-emerald-300';
    if (score >= 60) return 'bg-amber-500/15 text-amber-300';
    return 'bg-rose-500/15 text-rose-300';
};

const placementSubjects = [
    'Data Structures & Algorithms',
    'System Design & Scalability',
    'DBMS & SQL Queries',
    'Operating Systems & Threads',
    'Computer Networks & Protocols'
];

const tips = [
    "Before coding, talk through the brute-force approach first and explain its complexity.",
    "For recursion or DP problems, declare base cases and state transition relations clearly.",
    "Always state time and space complexities in Big-O notation when wrapping up your answer.",
    "Dry run your code with a small custom test case before the interviewer asks you to.",
    "Confirm details like duplicate values, negative numbers, or empty lists to show detail orientation.",
    "Structure your answers: Approach -> Dry Run -> Complexity Analysis -> Edge cases."
];

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [voices, setVoices] = useState([]);
    const [selectedVoice, setSelectedVoice] = useState(localStorage.getItem('interviewer_voice_name') || '');
    const [voiceRate, setVoiceRate] = useState(parseFloat(localStorage.getItem('interviewer_voice_rate') || '1.0'));
    const [voicePitch, setVoicePitch] = useState(parseFloat(localStorage.getItem('interviewer_voice_pitch') || '1.0'));
    const [tipIndex, setTipIndex] = useState(0);

    const loadChecklist = () => {
        const saved = localStorage.getItem('placement_checklist');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                return ['Data Structures & Algorithms'];
            }
        }
        return ['Data Structures & Algorithms'];
    };

    const [checkedSubjects, setCheckedSubjects] = useState(loadChecklist());

    const toggleSubject = (subj) => {
        const next = checkedSubjects.includes(subj)
            ? checkedSubjects.filter(s => s !== subj)
            : [...checkedSubjects, subj];
        setCheckedSubjects(next);
        localStorage.setItem('placement_checklist', JSON.stringify(next));
    };

    const readinessPercent = Math.round((checkedSubjects.length / placementSubjects.length) * 100);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            const updateVoices = () => {
                const list = window.speechSynthesis.getVoices();
                const englishVoices = list.filter(v => v.lang.startsWith('en'));
                setVoices(englishVoices);
                if (!selectedVoice && englishVoices.length > 0) {
                    const best = selectBestVoiceName(englishVoices);
                    setSelectedVoice(best);
                    localStorage.setItem('interviewer_voice_name', best);
                }
            };
            updateVoices();
            window.speechSynthesis.onvoiceschanged = updateVoices;
            return () => {
                window.speechSynthesis.onvoiceschanged = null;
            };
        }
    }, [selectedVoice]);

    const selectBestVoiceName = (englishVoices) => {
        const priorities = [
            /google.*us.*english/i,
            /microsoft.*natural/i,
            /microsoft.*aria/i,
            /microsoft.*guy/i,
            /microsoft.*zira/i,
            /samantha/i,
            /daniel/i
        ];
        for (const pattern of priorities) {
            const match = englishVoices.find(v => pattern.test(v.name));
            if (match) return match.name;
        }
        return englishVoices[0]?.name || '';
    };

    const handleVoiceChange = (e) => {
        const name = e.target.value;
        setSelectedVoice(name);
        localStorage.setItem('interviewer_voice_name', name);
    };

    const handleRateChange = (e) => {
        const rate = parseFloat(e.target.value);
        setVoiceRate(rate);
        localStorage.setItem('interviewer_voice_rate', rate.toString());
    };

    const handlePitchChange = (e) => {
        const pitch = parseFloat(e.target.value);
        setVoicePitch(pitch);
        localStorage.setItem('interviewer_voice_pitch', pitch.toString());
    };

    const testVoice = () => {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance("Welcome! I am your AI interviewer. Adjust my speed, pitch, and voice type to fit your preferences.");
            utterance.rate = voiceRate;
            utterance.pitch = voicePitch;
            const voiceObj = window.speechSynthesis.getVoices().find(v => v.name === selectedVoice);
            if (voiceObj) {
                utterance.voice = voiceObj;
            }
            window.speechSynthesis.speak(utterance);
        }
    };

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                const historyRes = await interviewService.getHistory();

                if (historyRes.success) {
                    setInterviews(historyRes.interviews || []);
                } else {
                    setError(historyRes.message || 'Failed to load interview history.');
                }
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
                setError('Failed to load dashboard metrics. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader size="lg" className="mx-auto text-primary-600" />
                    <p className="mt-4 text-gray-600 font-medium">Preparing your dashboard...</p>
                </div>
            </div>
        );
    }

    const completedInterviews = interviews.filter((interview) => interview.status === 'completed');
    const activeInterviews = interviews.filter((interview) => interview.status !== 'completed');
    const latestPendingInterview = activeInterviews[0];
    const latestCompletedInterview = completedInterviews[0];
    const bestScore = completedInterviews.length
        ? Math.max(...completedInterviews.map((interview) => interview.overallScore || 0))
        : null;
    const averageScore = completedInterviews.length
        ? Math.round(
              completedInterviews.reduce((sum, interview) => sum + (interview.overallScore || 0), 0) /
                  completedInterviews.length
          )
        : null;
    const completionRate = interviews.length ? Math.round((completedInterviews.length / interviews.length) * 100) : 0;
    const recentQuestions = completedInterviews
        .flatMap((interview) =>
            (interview.questions || []).map((question) => ({
                ...question,
                jobTitle: interview.jobTitle,
                interviewId: interview._id,
            }))
        )
        .sort((a, b) => (a.score || 0) - (b.score || 0))
        .slice(0, 4);

    const cards = [
        {
            label: 'Total Sessions',
            value: interviews.length,
            icon: Clock,
            color: 'bg-sky-50 text-sky-600 border-sky-100',
            meter: Math.min(100, interviews.length * 12),
        },
        {
            label: 'Average Score',
            value: averageScore === null ? 'N/A' : `${averageScore}%`,
            icon: Award,
            color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
            meter: averageScore || 0,
        },
        {
            label: 'Completion Rate',
            value: `${completionRate}%`,
            icon: CheckCircle2,
            color: 'bg-violet-50 text-violet-600 border-violet-100',
            meter: completionRate,
        },
        {
            label: 'Best Score',
            value: bestScore === null ? 'N/A' : `${bestScore}%`,
            icon: TrendingUp,
            color: 'bg-amber-50 text-amber-600 border-amber-100',
            meter: bestScore || 0,
        },
    ];

    const handleResumeLatest = () => {
        if (latestPendingInterview?._id) {
            navigate(`/interview-session/${latestPendingInterview._id}`);
            return;
        }

        navigate('/new-interview?preset=dsa');
    };

    const handleReviewLatest = () => {
        if (latestCompletedInterview?._id) {
            navigate(`/interview/${latestCompletedInterview._id}`);
            return;
        }

        navigate('/new-interview?preset=dsa');
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
            <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-r from-sky-500 via-violet-500 to-fuchsia-500 opacity-30 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.12),_transparent_30%)]" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <motion.section
                    className="mb-8 rounded-3xl border border-white/10 bg-slate-900/95 p-8 shadow-2xl shadow-slate-900/40 backdrop-blur-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
                        <div className="max-w-3xl space-y-4">
                            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold uppercase text-slate-100 shadow-sm shadow-sky-500/10">
                                <Sparkles className="h-4 w-4 text-sky-200" />
                                BTech CS Interview Studio
                            </p>
                            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
                                Welcome back, {user?.name || 'future engineer'}.
                            </h1>
                            <p className="max-w-2xl text-lg text-slate-300">
                                Practice DSA, track your scores, resume active sessions, and review feedback from one focused dashboard.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <Link to="/new-interview?preset=dsa">
                                <Button size="lg" className="w-full bg-gradient-to-r from-sky-500 to-violet-500 text-white shadow-xl shadow-sky-500/30">
                                    <Code2 className="h-5 w-5" />
                                    Start DSA Practice
                                </Button>
                            </Link>
                            <Button
                                type="button"
                                size="lg"
                                onClick={handleResumeLatest}
                                className="w-full bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                            >
                                <Play className="h-5 w-5" />
                                {latestPendingInterview ? 'Resume Latest' : 'New Session'}
                            </Button>
                        </div>
                    </div>
                </motion.section>

                {error && (
                    <div className="mb-8 rounded-3xl border border-red-400/20 bg-red-500/10 p-4 text-red-100">
                        <div className="flex items-center gap-3">
                            <AlertCircle className="w-6 h-6" />
                            <p>{error}</p>
                        </div>
                    </div>
                )}

                <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {cards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <motion.div
                                key={card.label}
                                className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30 transition duration-300 hover:-translate-y-1 hover:bg-slate-900"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="text-sm font-semibold uppercase text-slate-400">{card.label}</p>
                                        <p className="mt-4 text-3xl font-bold text-white">{card.value}</p>
                                    </div>
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${card.color}`}>
                                        <Icon className="h-6 w-6" />
                                    </div>
                                </div>
                                <div className="mt-5 h-2 rounded-full bg-white/5">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
                                        style={{ width: `${Math.min(100, card.meter)}%` }}
                                    />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Interactive BTech Placement Readiness, Tips, and Voice Settings Grid */}
                <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* BTech Placement Readiness Tracker */}
                    <motion.div
                        className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 relative overflow-hidden flex flex-col justify-between"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <Target className="h-5 w-5 text-emerald-400" />
                                <h3 className="text-lg font-bold text-white">Placement Readiness</h3>
                            </div>
                            <p className="text-xs text-slate-400 mb-4">Track BTech core subjects preparation progress.</p>
                            <div className="space-y-2.5">
                                {placementSubjects.map((subj) => (
                                    <label key={subj} className="flex items-center gap-3 text-sm text-slate-200 cursor-pointer select-none transition hover:text-white">
                                        <input
                                            type="checkbox"
                                            checked={checkedSubjects.includes(subj)}
                                            onChange={() => toggleSubject(subj)}
                                            className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-slate-900 accent-emerald-500"
                                        />
                                        <span className={checkedSubjects.includes(subj) ? 'line-through text-slate-500' : ''}>{subj}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 flex items-center gap-4 bg-slate-950/60 rounded-2xl p-4 border border-white/5">
                            <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
                                <svg className="w-14 h-14 transform -rotate-90">
                                    <circle cx="28" cy="28" r="22" stroke="#1e293b" strokeWidth="4" fill="transparent" />
                                    <circle
                                        cx="28"
                                        cy="28"
                                        r="22"
                                        stroke="#10b981"
                                        strokeWidth="4"
                                        fill="transparent"
                                        strokeDasharray={2 * Math.PI * 22}
                                        strokeDashoffset={2 * Math.PI * 22 - (readinessPercent / 100) * (2 * Math.PI * 22)}
                                        className="transition-all duration-500 ease-out"
                                    />
                                </svg>
                                <span className="absolute text-xs font-black text-white">{readinessPercent}%</span>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-300">Readiness Score</p>
                                <p className="text-[10px] text-slate-400">Target 100% to qualify for BTech mocks.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Rotating Placement Tips */}
                    <motion.div
                        className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 relative overflow-hidden flex flex-col justify-between"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <Sparkles className="h-5 w-5 text-amber-400" />
                                    <h3 className="text-lg font-bold text-white">Daily Prep Tips</h3>
                                </div>
                                <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500">Tip {tipIndex + 1}/{tips.length}</span>
                            </div>
                            <p className="text-xs text-slate-400 mb-6">Expert advice for technical interviews.</p>
                            
                            <div className="min-h-[100px] flex items-center justify-center p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                                <motion.p
                                    key={tipIndex}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-sm font-semibold text-slate-200 italic leading-relaxed"
                                >
                                    {tips[tipIndex]}
                                </motion.p>
                            </div>
                        </div>

                        <Button
                            type="button"
                            onClick={() => setTipIndex((prev) => (prev + 1) % tips.length)}
                            className="mt-6 w-full border border-slate-700 bg-slate-950 text-slate-200 hover:bg-slate-800"
                        >
                            Next Placement Tip
                        </Button>
                    </motion.div>

                    {/* AI Interviewer Speech Voice Settings */}
                    <motion.div
                        className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 relative overflow-hidden flex flex-col justify-between"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <Volume2 className="h-5 w-5 text-sky-400" />
                                <h3 className="text-lg font-bold text-white">AI Voice Assistant</h3>
                            </div>
                            <p className="text-xs text-slate-400 mb-4">Customize how questions sound in mock rooms.</p>

                            <div className="space-y-3">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Voice Profile</label>
                                    <select
                                        value={selectedVoice}
                                        onChange={handleVoiceChange}
                                        className="w-full text-xs bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500"
                                    >
                                        {voices.length === 0 ? (
                                            <option value="">Detecting English Voices...</option>
                                        ) : (
                                            voices.map((v) => (
                                                <option key={v.name} value={v.name}>
                                                    {v.name.replace(/Microsoft|Google/g, '').trim()} ({v.lang})
                                                </option>
                                            ))
                                        )}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Speed</span>
                                            <span className="text-[10px] font-semibold text-slate-400">{voiceRate}x</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="0.5"
                                            max="2"
                                            step="0.1"
                                            value={voiceRate}
                                            onChange={handleRateChange}
                                            className="w-full accent-sky-400 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                                        />
                                    </div>
                                    <div>
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Pitch</span>
                                            <span className="text-[10px] font-semibold text-slate-400">{voicePitch}</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="0.5"
                                            max="1.5"
                                            step="0.1"
                                            value={voicePitch}
                                            onChange={handlePitchChange}
                                            className="w-full accent-sky-400 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-2">
                            <Button
                                type="button"
                                onClick={testVoice}
                                disabled={voices.length === 0}
                                className="flex-1 bg-sky-500 text-white hover:bg-sky-400"
                            >
                                Test AI Voice
                            </Button>
                        </div>
                    </motion.div>
                </div>

                <div className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <section className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-white">DSA Practice Hub</h2>
                                <p className="mt-2 text-sm text-slate-400">Campus placement topics for BTech Computer Science interviews.</p>
                            </div>
                            <Link to="/new-interview?preset=dsa">
                                <Button className="bg-sky-500 text-white hover:bg-sky-400">
                                    <Code2 className="h-4 w-4" />
                                    Generate DSA Questions
                                </Button>
                            </Link>
                        </div>

                        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                            {['Arrays & Strings', 'Linked Lists', 'Trees & Graphs', 'Dynamic Programming'].map((topic) => (
                                <div key={topic} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <p className="font-semibold text-white">{topic}</p>
                                    <p className="mt-2 text-xs text-slate-400">Approach, dry run, edge cases, complexity</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-white">Quick Actions</h2>
                                <p className="mt-2 text-sm text-slate-400">Jump into the next useful step.</p>
                            </div>
                            <Activity className="h-7 w-7 text-emerald-300" />
                        </div>

                        <div className="mt-6 grid gap-3">
                            <button
                                type="button"
                                onClick={handleResumeLatest}
                                className="rounded-2xl bg-sky-500/10 p-4 text-left text-slate-100 ring-1 ring-sky-500/15 transition hover:bg-sky-500/20 focus:outline-none focus:ring-2 focus:ring-sky-300"
                            >
                                <p className="text-xs uppercase text-sky-200">Active work</p>
                                <p className="mt-2 font-semibold text-white">
                                    {latestPendingInterview ? `Resume ${latestPendingInterview.jobTitle}` : 'Start BTech DSA practice'}
                                </p>
                            </button>
                            <button
                                type="button"
                                onClick={handleReviewLatest}
                                className="rounded-2xl bg-violet-500/10 p-4 text-left text-slate-100 ring-1 ring-violet-500/15 transition hover:bg-violet-500/20 focus:outline-none focus:ring-2 focus:ring-violet-300"
                            >
                                <p className="text-xs uppercase text-violet-200">Feedback</p>
                                <p className="mt-2 font-semibold text-white">
                                    {latestCompletedInterview ? `Review ${latestCompletedInterview.overallScore}% report` : 'Create your first feedback report'}
                                </p>
                            </button>
                        </div>
                    </section>
                </div>

                <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
                    <section className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40">
                        <div className="flex items-center gap-3">
                            <Target className="h-6 w-6 text-emerald-300" />
                            <h2 className="text-2xl font-bold text-white">Focus List</h2>
                        </div>

                        {recentQuestions.length === 0 ? (
                            <div className="mt-6 rounded-2xl border border-dashed border-white/10 bg-white/5 p-6 text-slate-400">
                                <HelpCircle className="mb-4 h-8 w-8 text-slate-300" />
                                Complete one session to unlock weak-question review.
                            </div>
                        ) : (
                            <div className="mt-6 space-y-3">
                                {recentQuestions.map((question, index) => (
                                    <Link
                                        key={`${question.interviewId}-${index}`}
                                        to={`/interview/${question.interviewId}`}
                                        className="block rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <p className="line-clamp-2 text-sm font-semibold text-white">{question.question}</p>
                                            <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${getScoreClass(question.score)}`}>
                                                {question.score || 0}%
                                            </span>
                                        </div>
                                        <p className="mt-2 text-xs text-slate-400">{question.jobTitle}</p>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </section>

                    <section className="rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-white">Interview History</h2>
                                <p className="mt-2 text-sm text-slate-400">All sessions, scores, and resume points in one scan-friendly table.</p>
                            </div>
                            <Link to="/new-interview">
                                <Button variant="outline" className="border-slate-700 text-slate-100 hover:bg-slate-800">
                                    <BookOpen className="h-4 w-4" />
                                    Custom Interview
                                </Button>
                            </Link>
                        </div>

                        {interviews.length === 0 ? (
                            <div className="mt-8 rounded-2xl border border-dashed border-white/10 bg-white/5 p-10 text-center text-slate-300">
                                <HelpCircle className="mx-auto h-12 w-12 text-slate-300" />
                                <h3 className="mt-6 text-2xl font-bold text-white">Your interview timeline is empty.</h3>
                                <p className="mt-3 text-slate-400">Launch your first DSA session to start building score history.</p>
                                <Link to="/new-interview?preset=dsa">
                                    <Button className="mt-8 bg-gradient-to-r from-sky-500 to-violet-500 text-white">Start DSA practice</Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/70">
                                <table className="min-w-full divide-y divide-slate-800 text-sm text-slate-300">
                                    <thead className="bg-slate-950/90 text-left text-xs uppercase text-slate-500">
                                        <tr>
                                            <th className="px-6 py-4">Role</th>
                                            <th className="px-6 py-4">Level</th>
                                            <th className="px-6 py-4">Date</th>
                                            <th className="px-6 py-4">Score</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4 text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-800">
                                        {interviews.map((interview) => (
                                            <tr key={interview._id} className="transition hover:bg-slate-900/80">
                                                <td className="px-6 py-5">
                                                    <p className="text-sm font-semibold text-white">{interview.jobTitle}</p>
                                                    <p className="mt-1 max-w-xs truncate text-xs text-slate-400">
                                                        {interview.jobDescription || 'No description provided'}
                                                    </p>
                                                </td>
                                                <td className="px-6 py-5">
                                                    <span className="inline-flex rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200">
                                                        {interview.experienceLevel}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5 text-slate-400">
                                                    {formatDistanceToNow(new Date(interview.createdAt), { addSuffix: true })}
                                                </td>
                                                <td className="px-6 py-5">
                                                    {interview.status === 'completed' ? (
                                                        <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getScoreClass(interview.overallScore)}`}>
                                                            {interview.overallScore}%
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex rounded-full bg-slate-800 px-3 py-1 text-sm font-semibold text-slate-400">
                                                            --
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-5">
                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                                                            interview.status === 'completed'
                                                                ? 'bg-emerald-500/15 text-emerald-300'
                                                                : 'bg-amber-500/15 text-amber-300'
                                                        }`}
                                                    >
                                                        {interview.status === 'completed' ? 'Completed' : 'In Progress'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5 text-right">
                                                    {interview.status === 'completed' ? (
                                                        <Link to={`/interview/${interview._id}`}>
                                                            <Button size="sm" variant="outline" className="border-slate-700 text-slate-100 hover:bg-slate-900">
                                                                View Feedback
                                                            </Button>
                                                        </Link>
                                                    ) : (
                                                        <Link to={`/interview-session/${interview._id}`}>
                                                            <Button size="sm" className="bg-amber-500 text-slate-950 hover:bg-amber-400">
                                                                Resume
                                                            </Button>
                                                        </Link>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
