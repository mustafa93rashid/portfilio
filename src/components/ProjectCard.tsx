import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProjectCardProps {
  project: {
    id: string;
    image: string;
    title: string;
    description: string;
    category: string;
    categoryColor: string;
    technologies: string[];
  };
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const isReversed = index % 2 !== 0;

  return (
    <article
      className={`group flex flex-col ${
        isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } gap-8 lg:gap-12 items-start glass-card bg-[#121216B3] backdrop-blur-[12px] border border-white/10 shadow-[0_4px_24px_-1px_rgba(0,0,0,0.2)] hover:border-primary/40 hover:bg-[#121216D9] p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1`}
    >
      <div className="w-full lg:w-3/5 overflow-hidden rounded-xl bg-slate-800 shadow-2xl shadow-black/20 ring-1 ring-white/10 group-hover:ring-primary/50 transition-all duration-500">
        <Link to={`/projects/${project.id}`} className="block aspect-video w-full overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
      </div>

      <div className="w-full lg:w-2/5 flex flex-col justify-center gap-6 py-2">
        <div>
          <span
            className={`inline-block py-1 px-3 rounded-full bg-${project.categoryColor}-500/10 text-${project.categoryColor}-400 text-xs font-bold uppercase tracking-wider mb-4 border border-${project.categoryColor}-500/20`}
          >
            {project.category}
          </span>

          <h3 className="text-white font-display font-bold text-3xl mb-3 group-hover:text-primary transition-colors">
            <Link to={`/projects/${project.id}`}>{project.title}</Link>
          </h3>

          <p className="text-slate-400 text-base leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-sm text-slate-500 font-medium">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-white/5 rounded-md border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-2">
          <Link
            to={`/projects/${project.id}`}
            className="group/btn inline-flex items-center gap-2 text-white font-bold text-sm bg-primary hover:bg-primary/90 px-6 py-3 rounded-lg shadow-lg shadow-primary/20 transition-all hover:shadow-primary/40 hover:-translate-y-0.5"
          >
            <span>View Case Study</span>
            <span className="material-symbols-outlined text-lg transition-transform group-hover/btn:translate-x-1">
              <ArrowUpRight />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;