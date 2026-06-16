import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Database, Layers3, Server, Workflow } from 'lucide-react';
import { Button } from '../components/ui';

const tracks = [
    {
        title: 'BTech CS DSA',
        icon: Code2,
        preset: 'dsa',
        description: 'Arrays, strings, linked lists, trees, graphs, recursion, DP, heaps, and complexity.',
        questions: [
            'Find two numbers whose sum equals a target.',
            'Detect a cycle in a linked list.',
            'Compare BFS and DFS with use cases.',
            'Explain memoization vs tabulation.',
        ],
    },
    {
        title: 'Frontend Developer',
        icon: Layers3,
        preset: 'frontend',
        description: 'React, hooks, state, accessibility, responsive layouts, API states, and performance.',
        questions: [
            'Explain stale closures in useEffect.',
            'How do controlled forms work in React?',
            'How would you optimize a large list?',
            'How do you handle API loading and errors?',
        ],
    },
    {
        title: 'Backend Developer',
        icon: Server,
        preset: 'backend',
        description: 'REST APIs, authentication, databases, middleware, validation, pagination, and security.',
        questions: [
            'Design interview session API routes.',
            'Explain JWT protected routes.',
            'How would you prevent unauthorized data access?',
            'What indexes would improve history queries?',
        ],
    },
    {
        title: 'Full Stack MERN',
        icon: Workflow,
        preset: 'fullstack',
        description: 'End-to-end app flow, deployment, auth, frontend/backend debugging, and maintainability.',
        questions: [
            'Walk through login to dashboard rendering.',
            'How do frontend and backend auth checks differ?',
            'How would you deploy React and Node?',
            'How would you debug a frontend 401 issue?',
        ],
    },
    {
        title: 'Data & AI',
        icon: BrainCircuit,
        preset: 'data',
        description: 'SQL, analytics, ML basics, model evaluation, data cleaning, and stakeholder explanation.',
        questions: [
            'Explain supervised vs unsupervised learning.',
            'How do you evaluate classification models?',
            'How would you handle missing values?',
            'Which charts fit trends and distributions?',
        ],
    },
    {
        title: 'Core CS',
        icon: Database,
        preset: 'core-cs',
        description: 'OS, DBMS, networks, OOP, normalization, deadlocks, indexing, and browser fundamentals.',
        questions: [
            'Explain process vs thread.',
            'What is deadlock and how can it be prevented?',
            'Compare TCP and UDP.',
            'What happens when a URL is loaded?',
        ],
    },
];

const QuestionLibrary = () => (
    <div className="min-h-screen bg-slate-950 px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl">
                <p className="text-sm font-bold uppercase tracking-widest text-sky-300">Question Library</p>
                <h1 className="mt-4 text-4xl font-black sm:text-5xl">Choose a role and start a focused mock interview.</h1>
                <p className="mt-4 text-lg leading-8 text-slate-300">
                    PrepPilot AI asks different questions based on your target position, from BTech DSA to backend APIs and full-stack system flow.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {tracks.map((track, index) => {
                    const Icon = track.icon;
                    return (
                        <motion.article
                            key={track.title}
                            className="rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl shadow-slate-950/30"
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-500/15 text-sky-300">
                                    <Icon className="h-6 w-6" />
                                </div>
                                <Link to={`/new-interview?preset=${track.preset}`}>
                                    <Button size="sm" className="bg-white text-slate-950 hover:bg-slate-100">
                                        Practice
                                    </Button>
                                </Link>
                            </div>
                            <h2 className="mt-5 text-xl font-bold">{track.title}</h2>
                            <p className="mt-3 text-sm leading-6 text-slate-400">{track.description}</p>
                            <div className="mt-5 grid gap-2">
                                {track.questions.map((question) => (
                                    <div key={question} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
                                        {question}
                                    </div>
                                ))}
                            </div>
                        </motion.article>
                    );
                })}
            </div>
        </div>
    </div>
);

export default QuestionLibrary;
