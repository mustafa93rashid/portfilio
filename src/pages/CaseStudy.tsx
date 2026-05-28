import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Zap, LayoutGrid, Shield } from 'lucide-react';
import { projects } from '../data/projects';
import CallToAction from '../sections/Home/CallToAction';
import { ctaData4 } from '../data/ctaData';

const CaseStudy = () => {
    const { id } = useParams();
    const project = projects.find(p => p.id === id);

    if (!project) {
        return <Navigate to="/projects" replace />;
    }

    // Determine an icon to use for solution points dynamically or use a fallback. 
    // In a real app we might map this, here we cycle through 3 icons.
    const icons = [Zap, LayoutGrid, Shield];

    return (
        <div className="flex-grow w-full">
            <main className="pt-20">
                {/* Back navigation */}
                <div className="pt-8">
                    <Link to="/projects" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors group font-medium">
                        <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
                        Back to Works
                    </Link>
                </div>

                {/* Hero Section */}
                <section className="mx-auto  py-16 lg:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest`}>
                                Case Study: {project.category}
                            </div>
                            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white font-display">
                                {project.title}
                            </h1>
                            <p className="text-slate-400 text-lg lg:text-xl max-w-xl leading-relaxed">
                                {project.description}
                            </p>
                            <div className="flex gap-4">
                                <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:translate-y-[-2px] transition-all shadow-lg shadow-primary/20">
                                    View Live Project <ExternalLink size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl group-hover:bg-primary/30 transition-all"></div>
                            <img
                                alt={`${project.title} Preview`}
                                className="relative rounded-2xl border border-white/10 shadow-2xl w-full object-cover aspect-[4/3] bg-surface-dark"
                                src={project.image}
                            />
                        </div>
                    </div>
                </section>

                {/* Overview Section */}
                <section className="bg-white/[0.02] border-y border-white/5 py-24">
                    <div className="max-w-[1920px] mx-auto px-8 lg:px-20">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                            <div className="lg:col-span-7 space-y-6">
                                <h2 className="text-3xl font-bold text-white font-display">The Challenge</h2>
                                <div className="space-y-4 text-slate-400 text-lg leading-relaxed">
                                    <p>{project.challenge}</p>
                                </div>
                            </div>
                            <div className="lg:col-span-5">
                                <div className="glass-card bg-[#121216B3] backdrop-blur-[12px] border border-white/5 shadow-[0_4px_24px_-1px_rgba(0,0,0,0.2)] rounded-2xl p-8 space-y-8">
                                    <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4 font-display">Project Info</h3>
                                    <div className="grid grid-cols-2 gap-8">
                                        <div>
                                            <p className="text-xs font-bold uppercase text-primary mb-1 tracking-widest">Client</p>
                                            <p className="text-slate-200">{project.client}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase text-primary mb-1 tracking-widest">Role</p>
                                            <p className="text-slate-200">{project.role}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase text-primary mb-1 tracking-widest">Timeline</p>
                                            <p className="text-slate-200">{project.timeline}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase text-primary mb-1 tracking-widest">Services</p>
                                            <p className="text-slate-200">{project.services}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Strategy & Solution */}
                <section className="max-w-[1920px] mx-auto px-8 lg:px-20 py-24">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-4xl font-bold text-white font-display">Strategy &amp; Solution</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">
                            We implemented a modular design system and a high-performance architecture to deliver an exceptional experience.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {project.solutionPoints.map((point, index) => {
                            const IconComponent = icons[index % icons.length];
                            return (
                                <div key={index} className="glass-card bg-[#121216B3] backdrop-blur-[12px] border border-white/5 shadow-[0_4px_24px_-1px_rgba(0,0,0,0.2)] p-8 rounded-2xl hover:border-primary/50 transition-colors">
                                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
                                        <IconComponent className="text-primary" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3 font-display">{point.title}</h3>
                                    <p className="text-slate-400 leading-relaxed">{point.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Results & Impact */}
                <section>
                    <div className="bg-primary rounded-[2rem] p-12 lg:p-20 overflow-hidden relative shadow-2xl shadow-primary/20">
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-[-20deg] translate-x-1/2"></div>
                        <div className="relative z-10">
                            <h2 className="text-white text-3xl lg:text-4xl font-bold mb-12 font-display">Project Results &amp; Impact</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                                {project.results.map((result, i) => (
                                    <div key={i} className="space-y-2">
                                        <p className="text-white/60 text-sm font-bold uppercase tracking-widest">{result.label}</p>
                                        <p className="text-white text-5xl font-bold font-display">{result.value}</p>
                                        <p className="text-white/80 text-sm">{result.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>



                {/* CTA Section */}

                            <CallToAction data={ctaData4} />

            </main>
        </div>
    );
};

export default CaseStudy;
