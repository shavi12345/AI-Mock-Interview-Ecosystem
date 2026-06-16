import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Mic, Shield, Sparkles, Award } from 'lucide-react';
import { Button } from '../components/ui';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { isAuthenticated } = useAuth();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: 'easeOut',
            },
        },
    };

    return (
        <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
            <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-br from-sky-500/20 via-violet-500/10 to-fuchsia-500/20 blur-3xl" />
            <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />
            <div className="absolute right-0 top-44 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
                <motion.section
                    className="rounded-[2rem] border border-white/10 bg-slate-900/90 px-8 py-16 shadow-2xl shadow-slate-950/40 backdrop-blur-xl"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                        <div className="space-y-6">
                            <motion.div
                                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-sky-100 shadow-sm"
                                variants={itemVariants}
                            >
                                <Sparkles className="h-4 w-4 text-sky-200" />
                                AI-backed mock interviews
                            </motion.div>

                            <motion.h1
                                className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl"
                                variants={itemVariants}
                            >
                                Practice smarter and shine brighter in every interview.
                            </motion.h1>

                            <motion.p
                                className="max-w-3xl text-lg leading-8 text-slate-300"
                                variants={itemVariants}
                            >
                                Interviewer.ai turns your job target, resume, and experience level into a dynamic mock interview with reactive feedback, confidence-building prompts, and score summaries.
                            </motion.p>

                            <motion.div className="flex flex-wrap items-center gap-4" variants={itemVariants}>
                                {isAuthenticated ? (
                                    <Link to="/dashboard">
                                        <Button size="lg" className="rounded-3xl bg-gradient-to-r from-sky-500 to-violet-500 text-white shadow-xl shadow-sky-500/30">
                                            Open Your Dashboard
                                        </Button>
                                    </Link>
                                ) : (
                                    <>
                                        <Link to="/login">
                                            <Button size="lg" className="rounded-3xl bg-white text-slate-950 shadow-xl shadow-slate-900/20">
                                                Start Practicing Now
                                            </Button>
                                        </Link>
                                        <Link to="/register">
                                            <Button size="lg" variant="outline" className="rounded-3xl border-white/20 text-white hover:bg-white/10">
                                                Create Free Account
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </motion.div>
                        </div>

                        <motion.div
                            className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/40"
                            variants={itemVariants}
                        >
                            <div className="flex items-center gap-3 text-slate-100">
                                <div className="grid h-14 w-14 place-items-center rounded-3xl bg-sky-500/15 text-sky-300">
                                    <Award className="h-7 w-7" />
                                </div>
                                <div>
                                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Featured outcome</p>
                                    <p className="mt-2 text-2xl font-bold text-white">Boost your confidence by 45%</p>
                                </div>
                            </div>
                            <div className="mt-8 grid gap-4">
                                {[
                                    { title: 'Realistic Interview Flow', detail: 'From behavioral to technical prompts, get hands-on practice.' },
                                    { title: 'Smart Resume Context', detail: 'Add your resume to make questions more relevant to your background.' },
                                    { title: 'Instant Feedback', detail: 'Receive score updates and improvement suggestions after each session.' },
                                ].map((item) => (
                                    <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                                        <p className="font-semibold text-white">{item.title}</p>
                                        <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </motion.section>

                <motion.section
                    className="mt-16 rounded-[2rem] border border-white/10 bg-slate-900/90 px-8 py-16 shadow-2xl shadow-slate-950/40 backdrop-blur-xl"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                >
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white">Features that make practice feel premium</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-slate-400">A vibrant experience designed to keep you motivated, informed, and ready for every interview.</p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {[
                            { title: 'Tailored prompts', description: 'Job-specific questions generated from your role and skill summary.', icon: Sparkles, accent: 'from-sky-500 to-cyan-400' },
                            { title: 'Voice-enabled answers', description: 'Speak naturally and capture responses with browser speech recognition.', icon: Mic, accent: 'from-violet-500 to-fuchsia-500' },
                            { title: 'Progress insights', description: 'Track scores, trends, and strengths with a dashboard built for growth.', icon: Shield, accent: 'from-amber-500 to-orange-400' },
                        ].map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={index}
                                    className="rounded-[1.8rem] border border-white/10 bg-slate-950/80 p-8 shadow-lg shadow-slate-950/20 transition hover:-translate-y-1 hover:border-white/20"
                                    variants={itemVariants}
                                >
                                    <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br ${feature.accent} text-white shadow-xl shadow-slate-950/20`}>
                                        <Icon className="h-7 w-7" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                                    <p className="mt-3 text-slate-400">{feature.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.section>
            </div>
        </div>
    );
};

export default Home;
