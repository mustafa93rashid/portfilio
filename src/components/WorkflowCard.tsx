import type { WorkflowItem } from "../data/workflowData";

interface WorkflowCardProps {
  item: WorkflowItem;
}

const WorkflowCard = ({ item }: WorkflowCardProps) => {
  const Icon = item.icon;

  return (
    <div className="glass-card bg-surface-dark/60 border border-border-dark rounded-xl p-6 relative z-10 flex flex-col gap-4 group hover:-translate-y-1 transition-transform duration-300">
      <div className="flex items-center justify-between">
        <div className="size-10 rounded-full bg-surface-dark border border-border-dark flex items-center justify-center text-primary font-mono font-bold text-lg shadow-[0_0_15px_rgba(124,92,255,0.2)] group-hover:bg-primary group-hover:text-white transition-colors">
          {item.id}
        </div>

        <Icon className="text-border-dark group-hover:text-primary/50 transition-colors" />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-white font-display font-bold text-lg">
          {item.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
};

export default WorkflowCard;