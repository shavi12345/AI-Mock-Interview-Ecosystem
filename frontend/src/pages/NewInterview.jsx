import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, FileText, Code2, GraduationCap, BrainCircuit } from 'lucide-react';
import { Button, Loader } from '../components/ui';
import interviewService from '../services/interviewService';
import toast from 'react-hot-toast';

const NewInterview = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [formData, setFormData] = useState({
        jobTitle: '',
        experienceLevel: 'Mid',
        jobDescription: '',
    });
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('Initializing interview...');

    const presets = {
        dsa: {
            jobTitle: 'BTech Computer Science DSA Interview',
            experienceLevel: 'Junior',
            jobDescription:
                'Campus placement DSA practice for BTech Computer Science: arrays, strings, linked lists, stacks, queues, trees, graphs, recursion, dynamic programming, sorting, searching, time complexity, space complexity, and edge cases.',
        },
        frontend: {
            jobTitle: 'Frontend React Developer Interview',
            experienceLevel: 'Mid',
            jobDescription:
                'Frontend developer interview covering React, JavaScript, hooks, forms, accessibility, responsive UI, API integration, state management, performance, and debugging.',
        },
        backend: {
            jobTitle: 'Backend Node.js Developer Interview',
            experienceLevel: 'Mid',
            jobDescription:
                'Backend developer interview covering Node.js, Express, REST APIs, authentication, authorization, MongoDB, validation, middleware, error handling, indexing, and security.',
        },
        fullstack: {
            jobTitle: 'Full Stack MERN Developer Interview',
            experienceLevel: 'Mid',
            jobDescription:
                'Full stack interview covering React, Node, Express, MongoDB, authentication, API design, deployment, debugging, performance, and maintainable project structure.',
        },
        data: {
            jobTitle: 'Data Analyst and AI Interview',
            experienceLevel: 'Junior',
            jobDescription:
                'Data and AI interview covering SQL, Python, data cleaning, visualization, model evaluation, supervised learning, unsupervised learning, and stakeholder communication.',
        },
        'core-cs': {
            jobTitle: 'Computer Science Core Subjects Interview',
            experienceLevel: 'Junior',
            jobDescription:
                'BTech Computer Science fundamentals: operating systems, DBMS, computer networks, OOP, SQL, transactions, deadlocks, normalization, indexing, and browser basics.',
        },
    };

    const applyPreset = (presetName) => {
        setFormData(presets[presetName] || presets.dsa);
    };

    useEffect(() => {
        const preset = searchParams.get('preset');
        if (preset) {
            applyPreset(preset);
        }
    }, [searchParams]);

    const handleTextChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            setResume(file);
        } else {
            toast.error('Please upload a valid PDF file.');
            e.target.value = null;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.jobTitle.trim()) {
            return toast.error('Job Title is required.');
        }

        let loadingInterval;
        try {
            setLoading(true);
            setLoadingMessage('Parsing resume profiles...');

            // Form data with file capability
            const submissionData = new FormData();
            submissionData.append('jobTitle', formData.jobTitle);
            submissionData.append('experienceLevel', formData.experienceLevel);
            submissionData.append('jobDescription', formData.jobDescription);
            if (resume) {
                submissionData.append('resume', resume);
            }

            // Periodical message shifts for loading visual experience
            loadingInterval = setInterval(() => {
                const messages = [
                    'Scanning job description keywords...',
                    'Generating custom interview scenarios...',
                    'Preparing recruiter AI nodes...',
                    'Connecting to Gemini servers...',
                ];
                const randMsg = messages[Math.floor(Math.random() * messages.length)];
                setLoadingMessage(randMsg);
            }, 3000);

            const response = await interviewService.startInterview(submissionData);

            const interviewId = response?.interview?._id || response?._id;
            if (response?.success && interviewId) {
                toast.success('AI Interview generated successfully!');
                navigate(`/interview-session/${interviewId}`);
            } else {
                toast.error(response?.message || 'Failed to create interview.');
            }
        } catch (error) {
            console.error('Error starting interview:', error);
            const errorMessage =
                error.response?.data?.message ||
                error.response?.statusText ||
                error.message ||
                'Failed to start interview. Check connection.';
            toast.error(errorMessage);
        } finally {
            if (loadingInterval) {
                clearInterval(loadingInterval);
            }
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="text-center max-w-sm">
                    <Loader size="lg" className="mx-auto text-primary-600 mb-6" />
                    <motion.p
                        className="text-lg font-bold text-gray-800"
                        key={loadingMessage}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        {loadingMessage}
                    </motion.p>
                    <p className="mt-2 text-sm text-gray-500">This can take a few seconds as the AI reads your context and crafts the questions.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative min-h-screen overflow-hidden bg-slate-950/5 py-12 px-4 sm:px-6 lg:px-8 text-slate-900">
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-br from-sky-400/20 via-transparent to-violet-400/10 blur-3xl" />
            <div className="pointer-events-none absolute right-0 top-20 -z-10 h-72 w-72 rounded-full bg-fuchsia-400/10 blur-3xl" />
            <div className="pointer-events-none absolute left-0 bottom-20 -z-10 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

            <div className="mx-auto flex max-w-6xl flex-col gap-10">
                <div className="rounded-[2rem] border border-white/60 bg-white/90 shadow-2xl backdrop-blur-xl p-8 sm:p-10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div className="max-w-2xl">
                            <span className="inline-flex rounded-full bg-gradient-to-r from-primary-600 to-violet-600 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-white shadow-sm">
                                AI powered interview
                            </span>
                            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                                Build a polished mock interview experience in minutes.
                            </h1>
                            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                                Generate tailored technical questions, leverage your resume, and enter the interview with confidence.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {['DSA Ready', 'Resume Smart', 'Instant Setup', 'Placement Mode'].map((item, index) => (
                                <div key={index} className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm">
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/95 shadow-2xl p-8 sm:p-10">
                        <div className="mb-10 rounded-[1.75rem] bg-gradient-to-r from-sky-500 to-violet-500 p-6 text-white shadow-lg shadow-sky-200/30">
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/20">
                                    <Sparkles className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-sm uppercase tracking-[0.3em] text-white/80">Ready for your next step?</p>
                                    <h2 className="mt-2 text-2xl font-bold">Create a smart interview session tailored to your goals.</h2>
                                </div>
                            </div>
                        </div>

                        <div className="mb-8 grid gap-3 sm:grid-cols-3">
                            <button
                                type="button"
                                onClick={() => applyPreset('dsa')}
                                className="rounded-2xl border border-primary-100 bg-primary-50 p-4 text-left transition hover:border-primary-300 hover:bg-primary-100 focus:outline-none focus:ring-4 focus:ring-primary-100"
                            >
                                <Code2 className="h-5 w-5 text-primary-600" />
                                <p className="mt-3 text-sm font-bold text-slate-950">BTech CS DSA</p>
                                <p className="mt-1 text-xs text-slate-600">Arrays, trees, graphs, DP, complexity</p>
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    setFormData({
                                        jobTitle: 'Computer Science Core Subjects Interview',
                                        experienceLevel: 'Junior',
                                        jobDescription:
                                            'BTech Computer Science fundamentals: operating systems, DBMS, computer networks, OOP, SQL, transactions, deadlocks, normalization, and system basics.',
                                    })
                                }
                                className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-primary-300 hover:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
                            >
                                <GraduationCap className="h-5 w-5 text-slate-700" />
                                <p className="mt-3 text-sm font-bold text-slate-950">CS Fundamentals</p>
                                <p className="mt-1 text-xs text-slate-600">OS, DBMS, CN, OOP interview prep</p>
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    setFormData({
                                        jobTitle: 'Campus Placement HR and Technical Interview',
                                        experienceLevel: 'Junior',
                                        jobDescription:
                                            'Campus placement interview practice with technical explanation, projects, communication, strengths, weaknesses, problem solving, and behavioral questions.',
                                    })
                                }
                                className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-primary-300 hover:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
                            >
                                <BrainCircuit className="h-5 w-5 text-slate-700" />
                                <p className="mt-3 text-sm font-bold text-slate-950">Placement Mix</p>
                                <p className="mt-1 text-xs text-slate-600">Technical plus HR practice</p>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid gap-6">
                                <label className="space-y-3">
                                    <span className="text-sm font-semibold text-slate-700">Target Job Title *</span>
                                    <input
                                        type="text"
                                        name="jobTitle"
                                        value={formData.jobTitle}
                                        onChange={handleTextChange}
                                        placeholder="e.g. Senior React Developer, Product Manager, Data Analyst"
                                        className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-base text-slate-900 shadow-sm outline-none transition focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
                                        required
                                    />
                                </label>

                                <label className="space-y-3">
                                    <span className="text-sm font-semibold text-slate-700">Experience Level</span>
                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                                        {['Junior', 'Mid', 'Senior', 'Lead'].map((level) => (
                                            <button
                                                type="button"
                                                key={level}
                                                onClick={() => setFormData({ ...formData, experienceLevel: level })}
                                                className={`rounded-3xl border px-4 py-3 text-sm font-semibold transition ${formData.experienceLevel === level
                                                    ? 'border-transparent bg-primary-600 text-white shadow-xl shadow-primary-200/50'
                                                    : 'border-slate-200 bg-white text-slate-700 hover:border-primary-300 hover:bg-slate-50'
                                                    }`}
                                            >
                                                {level}
                                            </button>
                                        ))}
                                    </div>
                                </label>

                                <label className="space-y-3">
                                    <span className="text-sm font-semibold text-slate-700">Job Description / Skills (Optional)</span>
                                    <textarea
                                        name="jobDescription"
                                        value={formData.jobDescription}
                                        onChange={handleTextChange}
                                        rows="5"
                                        placeholder="Paste the job requirements, key responsibilities, or bullet points here. This helps the AI generate context-specific technical questions."
                                        className="min-h-[140px] w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-base text-slate-900 shadow-sm outline-none transition focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
                                    />
                                </label>
                            </div>

                            <label className="relative block space-y-4 rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-5 py-6 text-center transition hover:border-primary-300 hover:bg-slate-100">
                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-white shadow-sm">
                                    <FileText className="h-6 w-6 text-slate-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">Upload PDF Resume (Optional)</p>
                                    <p className="text-sm text-slate-500">If uploaded, AI will tailor questions to your resume and role.</p>
                                </div>
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                />
                                <p className="text-sm text-slate-500">
                                    {resume ? `Selected file: ${resume.name}` : 'Click anywhere here to choose a file.'}
                                </p>
                            </label>

                            <div className="pt-2">
                                <Button type="submit" className="w-full rounded-3xl bg-gradient-to-r from-primary-600 to-violet-600 px-6 py-4 text-base font-semibold text-white shadow-xl shadow-primary-500/20 hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-primary-200">
                                    Generate Interview Session
                                </Button>
                            </div>
                        </form>
                    </div>

                    <aside className="space-y-6 rounded-[2rem] border border-slate-200 bg-slate-950/95 p-8 text-white shadow-2xl shadow-slate-900/30">
                        <div className="space-y-3">
                            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Why this interview</p>
                            <h2 className="text-2xl font-bold">A more confident preparation experience</h2>
                            <p className="text-slate-300">
                                This session helps you rehearse with realistic prompts, maintain structure, and focus on the skills that matter most for your next role.
                            </p>
                        </div>

                        <div className="grid gap-4">
                            {[
                                { title: 'Tailored question set', description: 'AI generates questions for your selected role and experience.' },
                                { title: 'Resume-aware context', description: 'Use your resume to create more relevant prompts (optional).' },
                                { title: 'Fast setup', description: 'Launch a full mock interview with a single click.' },
                            ].map((item) => (
                                <div key={item.title} className="rounded-3xl border border-slate-800/60 bg-white/5 p-5 backdrop-blur-md">
                                    <p className="text-base font-semibold text-white">{item.title}</p>
                                    <p className="mt-2 text-sm text-slate-300">{item.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-3xl border border-slate-800/60 bg-white/5 p-5 text-sm text-slate-300">
                            <p className="font-semibold text-white">Pro tip</p>
                            <p className="mt-2 leading-6">
                                Add a short job description or key responsibilities to make the questions even more aligned with the role.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default NewInterview;
