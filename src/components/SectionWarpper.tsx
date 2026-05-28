import type { ReactNode } from "react";

type SectionWrapperProps = {
    children: ReactNode;
    className?: string;
};

export function SectionWrapper({
    children,
    className,
}: SectionWrapperProps) {
    return (
        <section className={`border-t border-border-dark pt-10 ${className}`}>
            {children}
        </section>
    );
}
