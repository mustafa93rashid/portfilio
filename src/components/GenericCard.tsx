import type { ReactNode } from "react";

interface GenericCardProps {
  icon?: ReactNode;
  title: string;
  description: string;
  tags?: string[];
}

const GenericCard = ({ icon, title, description, tags }: GenericCardProps) => {
  return (
    <div className="group relative flex flex-col gap-4 rounded-xl border border-border-dark bg-surface-dark/60 p-8 transition-all hover:border-primary/50 hover:bg-surface-dark/90 backdrop-blur-md">

      {icon && (
        <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
          {icon}
        </div>
      )}

      <h4 className="text-xl font-bold text-white">
        {title}
      </h4>

      <p className="text-slate-400 leading-relaxed text-sm">
        {description}
      </p>

      {tags && (
        <ul className="mt-auto flex flex-wrap gap-2 pt-4">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded bg-black/30 px-2 py-1 text-xs text-slate-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GenericCard;