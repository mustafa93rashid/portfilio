import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "../../data/projectsData";
import { SectionWrapper } from "../../components/SectionWarpper";
import Tabs from "../../components/Tabs";
import SectionTitle from "../../components/SectionTitle";

const tabs = [
  "All Projects",
  "Web Apps",
  "Marketing Sites",
  "Design Systems",
] as const;

type ProjectTab = (typeof tabs)[number];

const ProjectsSection = () => {
  const [activeTab, setActiveTab] = useState<ProjectTab>("All Projects");

  const filteredProjects = useMemo(() => {
    if (activeTab === "All Projects") return projectsData;
    return projectsData.filter((project) => project.category === activeTab);
  }, [activeTab]);

  return (
    <SectionWrapper>
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <SectionTitle
            subtitle="Portfolio"
            title="Selected Works"
            description="Showcasing a curated selection of strategic digital products, 
                    from high-performance web applications to conversion-focused design systems."
            className="mb-0"
          />
        </div>

        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
        {filteredProjects.map((project) => (
          <article key={project.id} className="group flex flex-col gap-5">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border-dark bg-surface-dark">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button
                  type="button"
                  className="translate-y-4 transform rounded-full bg-white px-6 py-3 text-sm font-bold text-black shadow-lg transition-transform duration-300 group-hover:translate-y-0"
                >
                  View Case Study
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <h4 className="text-2xl font-bold text-white transition-colors group-hover:text-primary">
                  {project.title}
                </h4>

                <ArrowUpRight className="shrink-0 text-slate-500 transition-colors group-hover:text-white" />
              </div>

              <p className="line-clamp-2 text-slate-400">
                {project.description}
              </p>

              <div className="mt-2 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-border-dark px-2 py-1 text-xs font-medium text-slate-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="mt-10 rounded-xl border border-border-dark bg-surface-dark p-8 text-center text-slate-400">
          No projects found in this category.
        </div>
      )}
    </SectionWrapper>
  );
};

export default ProjectsSection;
