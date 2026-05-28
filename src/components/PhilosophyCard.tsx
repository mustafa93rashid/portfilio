import type { ElementType } from "react";

interface PhilosophyCardProps {
    icon: ElementType;
    title: string;
    description: string;
}

const PhilosophyCard = ({ icon: Icon, title, description }: PhilosophyCardProps) => {
    return (
        <div className="glass-card bg-[#14141499] backdrop-blur-[16px] border border-white/10 p-6 rounded-xl text-center flex flex-col items-center gap-3 hover:-translate-y-1 transition-transform duration-300">

            <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 shadow-[0_0_15px_rgba(124,92,255,0.2)]">
                <Icon size={28} />
            </div>

            <h4 className="font-bold text-lg text-slate-100">
                {title}
            </h4>

            <p className="text-sm text-slate-400 leading-relaxed">
                {description}
            </p>

        </div>
    );
};

export default PhilosophyCard;