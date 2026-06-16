import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-950 py-10 text-slate-300">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-8 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
                    <div>
                        <div className="flex items-center gap-3 text-white">
                            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-sky-500/15 text-sky-300">
                                <GraduationCap className="h-5 w-5" />
                            </span>
                            <span className="text-xl font-black">PrepPilot AI</span>
                        </div>
                        <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
                            Role-based mock interviews with webcam practice, DSA question sets, voice answers, scorecards, and guided feedback.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white">Practice</h4>
                        <div className="mt-4 grid gap-2 text-sm">
                            <Link to="/library" className="hover:text-white">
                                Question Library
                            </Link>
                            <Link to="/roadmap" className="hover:text-white">
                                Placement Roadmap
                            </Link>
                            <Link to="/new-interview?preset=dsa" className="hover:text-white">
                                DSA Interview
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white">Account</h4>
                        <div className="mt-4 grid gap-2 text-sm">
                            <Link to="/dashboard" className="hover:text-white">
                                Dashboard
                            </Link>
                            <Link to="/login" className="hover:text-white">
                                Login
                            </Link>
                            <Link to="/register" className="hover:text-white">
                                Create Account
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t border-slate-800 pt-6 text-sm text-slate-500">
                    &copy; {currentYear} PrepPilot AI. Built for focused interview preparation.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
