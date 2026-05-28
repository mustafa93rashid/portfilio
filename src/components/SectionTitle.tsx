interface SectionTitleProps {
    subtitle: string;
    title: string;
    description?: string;
    align?: 'left' | 'center';
    className?: string;
}

const SectionTitle = ({ subtitle, title, description, align = 'left', className = '' }: SectionTitleProps) => {
    return (
        <div className={`flex  flex-col gap-4  mb-12 ${align === 'center' ? 'items-center text-center' : ''} ${className}`}>
            <h2 className="text-primary font-bold tracking-wide uppercase text-sm">
                {subtitle}
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                {title}
            </h3>
            {description && (
                <p className={`text-slate-400 text-lg ${align === 'center' ? 'max-w-3xl' : 'max-w-2xl'}`}>
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionTitle;
