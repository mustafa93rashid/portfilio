import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Code2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import clsx from 'clsx';
import { navLinks } from '../data/navLinks';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    const handleNavClick = () => {
        setIsMenuOpen(false);
        scrollToTop();
    };

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
    };

    const isActive = (path: string) => location.pathname === path;

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 16);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 lg:px-6">
            <div
                className={clsx(
                    'mx-auto flex h-[76px] max-w-[1400px] items-center justify-between rounded-2xl border transition-all duration-300',
                    isScrolled
                        ? 'border-white/10 bg-background-dark/75 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl'
                        : 'border-border-dark bg-background-dark/95'
                )}
            >
                <div className="flex w-full items-center justify-between px-5 lg:px-7">
                    <Link
                        to="/"
                        onClick={handleNavClick}
                        className="group flex items-center gap-3 text-white"
                    >
                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20 transition-transform duration-300 group-hover:scale-105">
                            <Code2 size={20} />
                        </div>

                        <div className="flex flex-col leading-none">
                            <span className="text-[15px] font-semibold tracking-[0.02em] text-white">
                                Mustafa Rashid
                            </span>
                            <span className="text-xs text-slate-400">
                                Front-End Developer
                            </span>
                        </div>
                    </Link>

                    <button
                        onClick={toggleMenu}
                        className="inline-flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>

                    <div className="hidden items-center gap-3 md:flex">
                        <nav className="flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2 py-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.id}
                                    to={link.path}
                                    onClick={handleNavClick}
                                    className={clsx(
                                        'relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                                        isActive(link.path)
                                            ? 'bg-primary text-white shadow-md shadow-primary/20'
                                            : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                                    )}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        <Link
                            to="/contact"
                            onClick={handleNavClick}
                            className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
                        >
                            Start a Project
                        </Link>
                    </div>
                </div>
            </div>

            <div
                className={clsx(
                    'mx-auto mt-3 max-w-[1400px] overflow-hidden rounded-2xl border border-white/10 bg-background-dark/95 backdrop-blur-xl transition-all duration-300 md:hidden',
                    isMenuOpen
                        ? 'pointer-events-auto max-h-[500px] opacity-100'
                        : 'pointer-events-none max-h-0 opacity-0'
                )}
            >
                <div className="flex flex-col px-4 py-4">
                    <nav className="flex flex-col gap-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.id}
                                to={link.path}
                                onClick={handleNavClick}
                                className={clsx(
                                    'rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300',
                                    isActive(link.path)
                                        ? 'bg-primary text-white'
                                        : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="mt-4 border-t border-white/10 pt-4">
                        <Link
                            to="/contact"
                            onClick={handleNavClick}
                            className="flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-white transition-all duration-300 hover:bg-primary/90"
                        >
                            Start a Project
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;