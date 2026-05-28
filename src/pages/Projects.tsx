import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
    return (
        <div className="flex-grow w-full relative">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#29204b1a_1px,transparent_1px),linear-gradient(to_bottom,#29204b1a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
                <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary/10 blur-[120px]"></div>
                <div className="absolute bottom-[10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-primary/10 blur-[100px]"></div>
            </div>

            <div className="relative z-10 py-16 lg:py-24  ">
                <div className="mb-12 max-w-3xl">
                    <h1 className="text-white font-black font-display text-5xl lg:text-7xl leading-[1.1] tracking-tight mb-6">
                        Selected <span className="text-primary">Works</span>
                    </h1>
                    <p className="text-slate-400 text-lg lg:text-xl max-w-2xl leading-relaxed">
                        Building high-performance digital products and immersive web experiences. Each project is crafted with focus on user experience, performance, and scalability.
                    </p>
                </div>

                <div className="mb-16 flex flex-wrap gap-3">
                    <button className="px-6 py-2 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 transition-all">All</button>
                    <button className="px-6 py-2 rounded-xl glass-card bg-[#121216B3] backdrop-blur-[12px] border border-white/10 shadow-[0_4px_24px_-1px_rgba(0,0,0,0.2)] text-slate-300 text-sm font-medium hover:text-white hover:border-primary/40 hover:bg-[#121216D9] transition-all">Web Apps</button>
                    <button className="px-6 py-2 rounded-xl glass-card bg-[#121216B3] backdrop-blur-[12px] border border-white/10 shadow-[0_4px_24px_-1px_rgba(0,0,0,0.2)] text-slate-300 text-sm font-medium hover:text-white hover:border-primary/40 hover:bg-[#121216D9] transition-all">E-commerce</button>
                    <button className="px-6 py-2 rounded-xl glass-card bg-[#121216B3] backdrop-blur-[12px] border border-white/10 shadow-[0_4px_24px_-1px_rgba(0,0,0,0.2)] text-slate-300 text-sm font-medium hover:text-white hover:border-primary/40 hover:bg-[#121216D9] transition-all">Mobile</button>
                    <button className="px-6 py-2 rounded-xl glass-card bg-[#121216B3] backdrop-blur-[12px] border border-white/10 shadow-[0_4px_24px_-1px_rgba(0,0,0,0.2)] text-slate-300 text-sm font-medium hover:text-white hover:border-primary/40 hover:bg-[#121216D9] transition-all">Design Systems</button>
                </div>

                <div className="grid grid-cols-1 gap-12 lg:gap-16">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
