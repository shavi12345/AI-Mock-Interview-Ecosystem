import { Link } from 'react-router-dom';
import { CalendarCheck2, Code2, FileText, GraduationCap, Video } from 'lucide-react';
import { Button } from '../components/ui';

const milestones = [
    {
        title: 'Week 1: DSA Basics',
        icon: Code2,
        items: ['Arrays and strings', 'Stacks and queues', 'Linked list fundamentals', 'Complexity analysis'],
    },
    {
        title: 'Week 2: Problem Solving',
        icon: GraduationCap,
        items: ['Binary search patterns', 'Two pointers and sliding window', 'Recursion', 'Trees and traversals'],
    },
    {
        title: 'Week 3: Advanced Practice',
        icon: CalendarCheck2,
        items: ['Graphs with BFS/DFS', 'Dynamic programming', 'Heap and priority queue', 'Mock coding explanations'],
    },
    {
        title: 'Week 4: Interview Readiness',
        icon: Video,
        items: ['Webcam mock sessions', 'Project explanation', 'HR questions', 'Feedback review and retakes'],
    },
];

const Roadmap = () => (
    <div className="min-h-screen bg-gray-50 px-4 py-14 text-slate-900 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
                <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div>
                        <p className="text-sm font-black uppercase tracking-widest text-primary-600">Placement Roadmap</p>
                        <h1 className="mt-4 text-4xl font-black sm:text-5xl">A practical preparation plan for BTech CS interviews.</h1>
                        <p className="mt-5 text-lg leading-8 text-slate-600">
                            Use this roadmap to move from DSA fundamentals to webcam mock interviews with structured answers and feedback.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link to="/new-interview?preset=dsa">
                                <Button size="lg">
                                    <Code2 className="h-5 w-5" />
                                    Start DSA Mock
                                </Button>
                            </Link>
                            <Link to="/library">
                                <Button size="lg" variant="outline">
                                    <FileText className="h-5 w-5" />
                                    Open Library
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="rounded-3xl bg-slate-950 p-6 text-white">
                        <p className="text-sm uppercase tracking-widest text-slate-400">Interview Formula</p>
                        <div className="mt-5 grid gap-3">
                            {['Clarify the problem', 'Explain the approach', 'Dry run an example', 'Discuss edge cases', 'Close with complexity'].map((step, index) => (
                                <div key={step} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-sky-500/15 text-sm font-black text-sky-300">
                                        {index + 1}
                                    </span>
                                    <span className="text-sm font-semibold">{step}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
                {milestones.map((milestone) => {
                    const Icon = milestone.icon;
                    return (
                        <article key={milestone.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-primary-50 text-primary-600">
                                    <Icon className="h-5 w-5" />
                                </div>
                                <h2 className="text-xl font-bold">{milestone.title}</h2>
                            </div>
                            <div className="mt-5 grid gap-2">
                                {milestone.items.map((item) => (
                                    <div key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </article>
                    );
                })}
            </div>
        </div>
    </div>
);

export default Roadmap;
