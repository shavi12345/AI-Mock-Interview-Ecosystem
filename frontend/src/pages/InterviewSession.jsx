import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    AlertCircle,
    ArrowRight,
    BrainCircuit,
    ChevronRight,
    Clock,
    Code2,
    Camera,
    CameraOff,
    ListChecks,
    Mic,
    MicOff,
    Sparkles,
    Target,
    Volume2,
} from 'lucide-react';
import { Button, Loader } from '../components/ui';
import interviewService from '../services/interviewService';
import toast from 'react-hot-toast';

const topicMatchers = [
    ['Array', /\barray|two numbers|target\b/i],
    ['Linked List', /\blinked list|cycle\b/i],
    ['Stack', /\bstack|parentheses\b/i],
    ['Binary Search', /\bbinary search\b/i],
    ['Graph', /\bgraph|bfs|dfs\b/i],
    ['Recursion', /\brecursion|recursive\b/i],
    ['Dynamic Programming', /\bdynamic programming|fibonacci|knapsack|subproblems\b/i],
    ['Complexity', /\btime complexity|space complexity\b/i],
    ['String', /\bstring|character\b/i],
];

const getDsaTopic = (question = '') =>
    topicMatchers.find(([, pattern]) => pattern.test(question))?.[0] || 'Problem Solving';

const getDsaHint = (question = '') => {
    if (/\barray|two numbers|target\b/i.test(question)) {
        return 'Mention brute force, hash map optimization, time complexity, and duplicate or negative number cases.';
    }

    if (/\blinked list|cycle\b/i.test(question)) {
        return 'Explain slow and fast pointers, why they meet, and what happens when there is no cycle.';
    }

    if (/\bstack|parentheses\b/i.test(question)) {
        return 'Describe push and pop rules, invalid closing brackets, and leftover opening brackets.';
    }

    if (/\bbinary search\b/i.test(question)) {
        return 'State the sorted-search condition, low/high pointer update, and O(log n) complexity.';
    }

    if (/\bgraph|bfs|dfs\b/i.test(question)) {
        return 'Compare queue versus recursion or stack, visited set, and use cases like shortest path or components.';
    }

    if (/\bdynamic programming|fibonacci|knapsack|subproblems\b/i.test(question)) {
        return 'Identify state, transition, base cases, and whether memoization or tabulation fits better.';
    }

    return 'Give a clear approach, dry run one example, discuss edge cases, then close with time and space complexity.';
};

const formatElapsedTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
        .toString()
        .padStart(2, '0');
    const remainingSeconds = (seconds % 60).toString().padStart(2, '0');
    return `${minutes}:${remainingSeconds}`;
};

const selectBestVoice = (voices) => {
    const priorities = [
        /google.*us.*english/i,
        /microsoft.*natural/i,
        /microsoft.*aria/i,
        /microsoft.*guy/i,
        /microsoft.*zira/i,
        /samantha/i,
        /daniel/i,
        /english/i,
        /en-us/i,
        /en-/i
    ];
    for (const pattern of priorities) {
        const match = voices.find(v => pattern.test(v.name) && v.lang.startsWith('en'));
        if (match) return match;
    }
    return voices.find(v => v.lang.startsWith('en')) || voices[0];
};

const countWords = (value = '') => value.trim().split(/\s+/).filter(Boolean).length;

const InterviewSession = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [interview, setInterview] = useState(null);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isCameraOn, setIsCameraOn] = useState(false);
    const [cameraError, setCameraError] = useState(null);
    const [error, setError] = useState(null);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);

    const recognitionRef = useRef(null);
    const videoRef = useRef(null);
    const mediaStreamRef = useRef(null);
    const synthRef = useRef(typeof window !== 'undefined' ? window.speechSynthesis : null);
    const currentIdxRef = useRef(0);

    useEffect(() => {
        currentIdxRef.current = currentIdx;
    }, [currentIdx]);

    useEffect(() => {
        const fetchInterview = async () => {
            try {
                setLoading(true);
                const response = await interviewService.getInterview(id);
                if (response.success) {
                    const interviewData = response.interview;
                    setInterview(interviewData);
                    setAnswers(interviewData.questions.map((question) => question.userAnswer || ''));
                } else {
                    setError('Interview session not found.');
                }
            } catch (err) {
                console.error('Error fetching interview:', err);
                setError('Failed to load interview session.');
            } finally {
                setLoading(false);
            }
        };

        fetchInterview();

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'en-US';
            let isCurrentlyRunning = false;

            recognition.onstart = () => {
                isCurrentlyRunning = true;
            };

            recognition.onresult = (event) => {
                let finalTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; i += 1) {
                    if (event.results[i].isFinal) {
                        finalTranscript += `${event.results[i][0].transcript} `;
                    }
                }

                if (finalTranscript) {
                    setAnswers((previousAnswers) => {
                        const updatedAnswers = [...previousAnswers];
                        const targetIdx = currentIdxRef.current;
                        updatedAnswers[targetIdx] = `${updatedAnswers[targetIdx] || ''} ${finalTranscript}`.trim();
                        return updatedAnswers;
                    });
                }
            };

            recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                setIsListening(false);
                if (event.error === 'no-speech') {
                    toast.error('No speech detected. Please speak clearly into your microphone.');
                } else if (event.error === 'network') {
                    toast.error('Network error. Please check your connection.');
                }
            };

            recognition.onend = () => {
                isCurrentlyRunning = false;
                setIsListening(false);
            };

            recognitionRef.current = recognition;
        } else {
            console.warn('Speech Recognition not supported in this browser');
        }

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }

            if (mediaStreamRef.current) {
                mediaStreamRef.current.getTracks().forEach((track) => track.stop());
            }

            if (synthRef.current) {
                synthRef.current.cancel();
            }
        };
    }, [id]);

    useEffect(() => {
        if (loading || submitting || error) return undefined;

        const timer = setInterval(() => {
            setElapsedSeconds((seconds) => seconds + 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [loading, submitting, error]);

    const speakQuestion = () => {
        if (!synthRef.current || !interview) return;

        try {
            synthRef.current.cancel();

            const savedVoiceName = localStorage.getItem('interviewer_voice_name');
            const savedRate = localStorage.getItem('interviewer_voice_rate');
            const savedPitch = localStorage.getItem('interviewer_voice_pitch');

            const utterance = new SpeechSynthesisUtterance(interview.questions[currentIdx].question);
            utterance.rate = savedRate ? parseFloat(savedRate) : 1.0;
            utterance.pitch = savedPitch ? parseFloat(savedPitch) : 1.0;
            utterance.volume = 1;

            // Get voices with a fallback
            let voices = synthRef.current.getVoices();
            if (voices.length === 0) {
                // If voices are not loaded yet, try waiting a bit
                setTimeout(() => {
                    voices = synthRef.current.getVoices();
                    let selectedVoice = null;
                    if (savedVoiceName) {
                        selectedVoice = voices.find(v => v.name === savedVoiceName);
                    }
                    if (!selectedVoice) {
                        selectedVoice = selectBestVoice(voices);
                    }
                    if (selectedVoice) {
                        utterance.voice = selectedVoice;
                    }
                    synthRef.current.speak(utterance);
                }, 100);
                return;
            }

            let selectedVoice = null;
            if (savedVoiceName) {
                selectedVoice = voices.find(v => v.name === savedVoiceName);
            }
            if (!selectedVoice) {
                selectedVoice = selectBestVoice(voices);
            }
            if (selectedVoice) {
                utterance.voice = selectedVoice;
            }

            synthRef.current.speak(utterance);
        } catch (err) {
            console.error('Error speaking question:', err);
        }
    };

    useEffect(() => {
        if (!interview || !synthRef.current) return undefined;

        // Ensure voices are loaded
        const loadVoicesAndSpeak = () => {
            if (synthRef.current.getVoices().length > 0) {
                const timer = setTimeout(() => {
                    speakQuestion();
                }, 500);
                return () => clearTimeout(timer);
            } else {
                // Wait for voices to load
                synthRef.current.onvoiceschanged = () => {
                    const timer = setTimeout(() => {
                        speakQuestion();
                    }, 500);
                    return () => clearTimeout(timer);
                };
            }
        };

        return loadVoicesAndSpeak();
    }, [currentIdx, interview]);

    const toggleListening = () => {
        if (!recognitionRef.current) {
            toast.error('Speech recognition is not supported in this browser. Please use Chrome, Safari or Edge.');
            return;
        }

        if (isListening) {
            try {
                recognitionRef.current.stop();
                setIsListening(false);
            } catch (err) {
                console.error('Error stopping recognition:', err);
                setIsListening(false);
            }
            toast.success('Speech capture paused.');
            return;
        }

        try {
            recognitionRef.current.abort(); // Clear any previous state
            recognitionRef.current.start();
            setIsListening(true);
            toast.success('Listening... Start speaking your answer.');
        } catch (err) {
            console.error('Failed to start speech recognition:', err);
            if (err.message.includes('recognition has already started')) {
                setIsListening(true); // Already started, just update state
            } else {
                toast.error('Failed to start speech recognition. Please check microphone permissions.');
            }
        }
    };

    const startCamera = async () => {
        if (!navigator.mediaDevices?.getUserMedia) {
            setCameraError('Camera is not supported in this browser.');
            return;
        }

        try {
            setCameraError(null);
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: 640, height: 360, facingMode: 'user' },
                audio: false,
            });
            mediaStreamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setIsCameraOn(true);
        } catch (cameraAccessError) {
            console.error('Camera permission error:', cameraAccessError);
            setCameraError('Camera permission was blocked. Allow camera access to use webcam interview mode.');
            setIsCameraOn(false);
        }
    };

    const stopCamera = () => {
        if (mediaStreamRef.current) {
            mediaStreamRef.current.getTracks().forEach((track) => track.stop());
            mediaStreamRef.current = null;
        }

        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }

        setIsCameraOn(false);
    };

    const toggleCamera = () => {
        if (isCameraOn) {
            stopCamera();
            return;
        }

        startCamera();
    };

    const stopSpeechTools = () => {
        if (synthRef.current) synthRef.current.cancel();
        if (isListening && recognitionRef.current) recognitionRef.current.stop();
    };

    const handleAnswerChange = (event) => {
        const updatedAnswers = [...answers];
        updatedAnswers[currentIdx] = event.target.value;
        setAnswers(updatedAnswers);
    };

    const goToQuestion = (index) => {
        stopSpeechTools();
        setCurrentIdx(index);
    };

    const nextQuestion = () => {
        stopSpeechTools();
        if (currentIdx < interview.questions.length - 1) {
            setCurrentIdx(currentIdx + 1);
        }
    };

    const prevQuestion = () => {
        stopSpeechTools();
        if (currentIdx > 0) {
            setCurrentIdx(currentIdx - 1);
        }
    };

    const handleFinish = async () => {
        stopSpeechTools();

        try {
            setSubmitting(true);
            const normalizedAnswers = interview.questions.map((_, index) => answers[index] || '');
            const response = await interviewService.submitAnswers(id, normalizedAnswers);

            if (response.success) {
                toast.success('Interview evaluated successfully!');
                navigate(`/interview/${id}`);
            } else {
                toast.error('Failed to analyze answers.');
            }
        } catch (submitError) {
            console.error('Error submitting answers:', submitError);
            toast.error(submitError.response?.data?.message || 'Error compiling results.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader size="lg" className="mx-auto text-primary-600 mb-4" />
                    <p className="text-gray-600 font-medium">Entering secure room...</p>
                </div>
            </div>
        );
    }

    if (submitting) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="text-center max-w-sm">
                    <Loader size="lg" className="mx-auto text-primary-600 mb-6 animate-spin" />
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                        <h2 className="text-xl font-bold text-gray-900 flex items-center justify-center gap-1">
                            <Sparkles className="w-5 h-5 text-amber-500 animate-bounce" />
                            Evaluating Your Interview
                        </h2>
                        <p className="text-gray-600">Analyzing clarity, technical depth, examples, and complexity coverage.</p>
                    </motion.div>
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
                    <p className="text-gray-500 mb-6">{error || 'Session could not be loaded.'}</p>
                    <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
                </div>
            </div>
        );
    }

    const currentQuestion = interview.questions[currentIdx]?.question || '';
    const currentAnswer = answers[currentIdx] || '';
    const answeredCount = answers.filter((answer) => answer?.trim()).length;
    const currentTopic = getDsaTopic(currentQuestion);
    const answerChecks = [
        { label: 'Approach', done: currentAnswer.trim().length > 30 },
        { label: 'Example', done: /\bexample|case|input|output|dry run\b/i.test(currentAnswer) },
        { label: 'Complexity', done: /\bo\(|time complexity|space complexity|complexity\b/i.test(currentAnswer) },
        { label: 'Edge cases', done: /\bedge|empty|null|duplicate|negative|single\b/i.test(currentAnswer) },
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <span className="text-xs uppercase tracking-widest font-extrabold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                            Active DSA Session
                        </span>
                        <h1 className="text-2xl font-bold text-gray-900 mt-2">{interview.jobTitle}</h1>
                        <p className="text-sm text-gray-500">{interview.experienceLevel} Level</p>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
                            <Clock className="mx-auto h-4 w-4 text-primary-600" />
                            <p className="mt-1 text-sm font-bold text-gray-900">{formatElapsedTime(elapsedSeconds)}</p>
                        </div>
                        <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
                            <Target className="mx-auto h-4 w-4 text-emerald-600" />
                            <p className="mt-1 text-sm font-bold text-gray-900">
                                {answeredCount}/{interview.questions.length}
                            </p>
                        </div>
                        <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
                            <Code2 className="mx-auto h-4 w-4 text-indigo-600" />
                            <p className="mt-1 text-sm font-bold text-gray-900">{currentTopic}</p>
                        </div>
                    </div>
                </div>

                <div className="w-full bg-gray-200 h-2 rounded-full mb-8 overflow-hidden">
                    <motion.div
                        className="bg-primary-600 h-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentIdx + 1) / interview.questions.length) * 100}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>

                <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
                    <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-6 sm:p-8 mb-6">
                        <div className="mb-6 overflow-hidden rounded-3xl border border-slate-200 bg-slate-950">
                            <div className="grid gap-0 lg:grid-cols-[1fr_260px]">
                                <div className="relative min-h-[220px] bg-slate-900 p-6 text-white">
                                    <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(14,165,233,0.16),_transparent_38%),linear-gradient(45deg,_rgba(16,185,129,0.14),_transparent_40%)]" />
                                    <div className="relative flex h-full min-h-[220px] flex-col justify-between">
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-widest text-sky-200">Webcam Interview Mode</p>
                                            <h2 className="mt-3 max-w-2xl text-2xl font-bold">Answer as if you are speaking to a real technical interviewer.</h2>
                                            <p className="mt-3 max-w-xl text-sm text-slate-300">
                                                Use camera for posture practice, voice for natural answers, and the checklist for DSA structure.
                                            </p>
                                        </div>
                                        <div className="mt-6 flex flex-wrap gap-3">
                                            <Button
                                                type="button"
                                                onClick={toggleCamera}
                                                className={`rounded-2xl ${isCameraOn
                                                    ? 'bg-rose-500 text-white hover:bg-rose-600'
                                                    : 'bg-white text-slate-950 hover:bg-slate-100'
                                                    }`}
                                            >
                                                {isCameraOn ? <CameraOff className="h-4 w-4" /> : <Camera className="h-4 w-4" />}
                                                {isCameraOn ? 'Stop Camera' : 'Start Camera'}
                                            </Button>
                                            <Button
                                                type="button"
                                                onClick={toggleListening}
                                                variant={isListening ? 'danger' : 'outline'}
                                                className={`rounded-2xl border ${isListening
                                                    ? 'bg-rose-500 text-white hover:bg-rose-600'
                                                    : 'border-white/30 text-white hover:bg-white/10'
                                                    }`}
                                            >
                                                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                                                {isListening ? 'Stop Voice' : 'Voice Answer'}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                                <div className="relative flex min-h-[220px] items-center justify-center bg-black">
                                    <video ref={videoRef} autoPlay muted playsInline className="h-full min-h-[220px] w-full object-cover" />
                                    {!isCameraOn && (
                                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-center text-slate-300">
                                            <Camera className="h-10 w-10 text-slate-500" />
                                            <p className="mt-3 text-sm font-semibold">Camera preview off</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            {cameraError && (
                                <div className="border-t border-rose-400/20 bg-rose-500/10 px-5 py-3 text-sm text-rose-100">
                                    {cameraError}
                                </div>
                            )}
                        </div>

                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center flex-shrink-0">
                                <BrainCircuit className="h-6 w-6 text-indigo-600" />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Interviewer AI</span>
                                    <button
                                        onClick={speakQuestion}
                                        className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-gray-100 transition"
                                        title="Speak Question"
                                    >
                                        <Volume2 className="w-5 h-5" />
                                    </button>
                                </div>
                                <h2 className="text-xl font-bold text-gray-900 mt-1 leading-relaxed">{currentQuestion}</h2>
                            </div>
                        </div>

                        <div className="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-950">
                            {getDsaHint(currentQuestion)}
                        </div>

                        <hr className="border-gray-100 my-6" />

                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <label className="text-sm font-bold text-gray-700">Your Answer</label>
                                <span className="text-xs text-gray-400">Speech-to-text or typing</span>
                            </div>

                            <div className="relative">
                                <textarea
                                    value={currentAnswer}
                                    onChange={handleAnswerChange}
                                    rows="9"
                                    placeholder="Start with the approach, add a dry run, cover edge cases, then mention time and space complexity."
                                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition text-gray-800 leading-relaxed pr-14"
                                />

                                {isListening && (
                                    <div className="absolute right-4 bottom-4 flex items-center gap-1 bg-red-50 px-2 py-1.5 rounded-lg border border-red-100">
                                        <span className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                                        <span className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                        <span className="w-1.5 h-1.5 bg-rose-600 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                                        <span className="text-xs text-rose-600 font-bold ml-1">Recording Voice</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-3 items-center justify-between">
                            <Button
                                onClick={toggleListening}
                                variant={isListening ? 'danger' : 'outline'}
                                className={`flex items-center gap-2 rounded-xl border ${isListening
                                    ? 'bg-rose-500 hover:bg-rose-600 text-white'
                                    : 'border-primary-600 text-primary-600 hover:bg-primary-50'
                                    }`}
                            >
                                {isListening ? (
                                    <>
                                        <MicOff className="w-4 h-4 animate-pulse" />
                                        Stop Capturing Voice
                                    </>
                                ) : (
                                    <>
                                        <Mic className="w-4 h-4" />
                                        Answer with Voice
                                    </>
                                )}
                            </Button>

                            <div className="text-xs text-gray-400 hidden sm:flex items-center gap-1">
                                <span>{countWords(currentAnswer)} words</span>
                            </div>
                        </div>
                    </div>

                    <aside className="space-y-4">
                        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                            <div className="mb-4 flex items-center gap-2">
                                <ListChecks className="h-5 w-5 text-primary-600" />
                                <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500">Answer Checks</h2>
                            </div>
                            <div className="grid gap-2">
                                {answerChecks.map((item) => (
                                    <div
                                        key={item.label}
                                        className={`flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-semibold ${item.done ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-50 text-gray-500'
                                            }`}
                                    >
                                        <span>{item.label}</span>
                                        <span>{item.done ? 'Done' : 'Open'}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
                            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500">Question Map</h2>
                            <div className="mt-4 grid grid-cols-5 gap-2">
                                {interview.questions.map((question, index) => (
                                    <button
                                        type="button"
                                        key={`${question.question}-${index}`}
                                        onClick={() => goToQuestion(index)}
                                        className={`aspect-square rounded-2xl text-sm font-bold transition ${currentIdx === index
                                            ? 'bg-primary-600 text-white shadow-md'
                                            : answers[index]?.trim()
                                                ? 'bg-emerald-50 text-emerald-700'
                                                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                            }`}
                                    >
                                        {index + 1}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>

                <div className="flex justify-between items-center gap-4">
                    <Button
                        variant="outline"
                        onClick={prevQuestion}
                        disabled={currentIdx === 0}
                        className="rounded-xl border border-gray-200 hover:bg-gray-100"
                    >
                        Previous Question
                    </Button>

                    {currentIdx < interview.questions.length - 1 ? (
                        <Button onClick={nextQuestion} className="bg-primary-600 hover:bg-primary-700 rounded-xl flex items-center gap-2">
                            Next Question
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    ) : (
                        <Button
                            onClick={handleFinish}
                            className="bg-emerald-600 hover:bg-emerald-700 rounded-xl flex items-center gap-2 shadow-md shadow-emerald-50"
                        >
                            Submit Session
                            <ArrowRight className="w-4 h-4" />
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InterviewSession;
