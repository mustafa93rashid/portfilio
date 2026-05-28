import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    to?: string;
}

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className,
    to,
    ...props
}: ButtonProps) => {
    const baseStyles = "inline-flex items-center justify-center font-bold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-dark disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-primary text-white hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(124,92,255,0.3)] focus:ring-primary/50",
        secondary: "bg-surface-dark text-white border border-border-dark hover:bg-border-dark hover:text-white focus:ring-border-dark/50",
        outline: "bg-transparent text-primary border border-primary hover:bg-primary/5 hover:shadow-[0_0_15px_rgba(124,92,255,0.3)] focus:ring-primary/50",
        ghost: "bg-transparent text-slate-400 hover:text-white hover:bg-white/5 focus:ring-white/20"
    };

    const sizes = {
        sm: "h-10 px-5 text-sm rounded-lg",
        md: "h-12 px-8 text-base rounded-lg",
        lg: "h-14 px-10 text-lg rounded-full"
    };

    const classes = clsx(baseStyles, variants[variant], sizes[size], className);

    if (to) {
        return (
            <Link to={to} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button
            className={classes}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
