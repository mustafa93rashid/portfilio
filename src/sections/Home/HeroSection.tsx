import { CheckCircle2, Shield, Zap } from "lucide-react";
import Button from "../../components/Button";

const heroFeatures = [
  {
    id: 1,
    icon: CheckCircle2,
    label: "Pixel Perfect",
  },
  {
    id: 2,
    icon: Zap,
    label: "Fast Performance",
  },
  {
    id: 3,
    icon: Shield,
    label: "Secure Code",
  },
];

const HeroSection = () => {
  return (
    <section className="w-full pt-[120px] h-[calc(100vh-50px)]">
      <div className="mx-auto justify-between flex h-full  flex-col-reverse gap-8  lg:flex-row lg:items-stretch lg:gap-16 ">
        {/* Left Side */}
        <div className="flex flex-1 items-center">
          <div className="flex max-w-2xl flex-col gap-6 lg:gap-8">
            <div className="flex flex-col gap-4">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Available for new projects
              </div>

              <h1 className="text-4xl font-black leading-tight tracking-tighter text-white sm:text-5xl lg:text-6xl">
                I Build Strategic <br className="hidden lg:block" />
                <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                  Web Experiences
                </span>{" "}
                <br className="hidden lg:block" />
                That Convert
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-slate-400">
                Specializing in high-performance React applications, Next.js
                architecture, and data-driven UX design strategies that drive
                business growth.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="primary" to="/projects">
                View Selected Work
              </Button>
              <Button variant="secondary" to="/contact">
                Contact Me
              </Button>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-6 text-sm text-slate-500">
              {heroFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.id} className="flex items-center gap-2">
                    <Icon size={18} className="text-slate-500" />
                    <span>{feature.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex flex-1">
          <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-2xl border border-border-dark bg-surface-dark shadow-2xl">
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-60" />

            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
              alt="Professional portrait of developer"
              className="h-full w-full object-cover"
            />

            <div className="absolute -inset-4 -z-10 rounded-full bg-primary/20 blur-3xl" />

            <div className="absolute bottom-6 left-6 z-20 flex items-center gap-3 rounded-xl border border-white/10 bg-black/60 p-3 backdrop-blur-md">
              <div className="flex -space-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-blue-500 text-[10px] font-bold text-white">
                  R
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-black text-[10px] font-bold text-white">
                  N
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-transparent bg-yellow-400 text-[10px] font-bold text-black">
                  JS
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-white">Tech Stack</p>
                <p className="text-[10px] text-slate-300">Modern &amp; Scalable</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;