import { Link, NavLink, useNavigate } from 'react-router-dom';
import { GraduationCap, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui';

const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition ${
        isActive ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
    }`;

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <Link to="/" className="flex items-center gap-3 text-xl font-black text-slate-950">
                        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-sky-300">
                            <GraduationCap className="h-5 w-5" />
                        </span>
                        <span>PrepPilot AI</span>
                    </Link>

                    <div className="hidden items-center gap-7 md:flex">
                        <NavLink to="/" className={navLinkClass}>
                            Home
                        </NavLink>
                        <NavLink to="/library" className={navLinkClass}>
                            Question Library
                        </NavLink>
                        <NavLink to="/roadmap" className={navLinkClass}>
                            Roadmap
                        </NavLink>
                        {isAuthenticated && (
                            <>
                                <NavLink to="/dashboard" className={navLinkClass}>
                                    Dashboard
                                </NavLink>
                                <NavLink to="/new-interview" className={navLinkClass}>
                                    New Interview
                                </NavLink>
                            </>
                        )}
                    </div>

                    <div className="hidden items-center gap-4 md:flex">
                        {isAuthenticated ? (
                            <>
                                <span className="text-sm font-semibold text-gray-700">{user?.name || 'User'}</span>
                                <Button variant="ghost" size="sm" onClick={handleLogout}>
                                    <LogOut className="h-4 w-4" />
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link to="/login">
                                    <Button variant="ghost" size="sm">
                                        Login
                                    </Button>
                                </Link>
                                <Link to="/register">
                                    <Button size="sm">Create Account</Button>
                                </Link>
                            </>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsOpen((open) => !open)}
                        className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>

                {isOpen && (
                    <div className="space-y-2 pb-4 md:hidden">
                        {[
                            ['/', 'Home'],
                            ['/library', 'Question Library'],
                            ['/roadmap', 'Roadmap'],
                            ...(isAuthenticated
                                ? [
                                      ['/dashboard', 'Dashboard'],
                                      ['/new-interview', 'New Interview'],
                                  ]
                                : [
                                      ['/login', 'Login'],
                                      ['/register', 'Create Account'],
                                  ]),
                        ].map(([to, label]) => (
                            <NavLink
                                key={to}
                                to={to}
                                onClick={closeMenu}
                                className="block rounded px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                            >
                                {label}
                            </NavLink>
                        ))}
                        {isAuthenticated && (
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="w-full rounded px-3 py-2 text-left text-sm font-semibold text-gray-700 hover:bg-gray-100"
                            >
                                Logout
                            </button>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
