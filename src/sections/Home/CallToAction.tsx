import Button from "../../components/Button";
import { SectionWrapper } from "../../components/SectionWarpper";

interface CallToActionProps {
  data: {
    title: string;
    title2: string;
    description: string;
    buttonText: string;
    buttonText2: string;
  };
}

const CallToAction = ({ data }: CallToActionProps) => {
  return (
    <SectionWrapper className="pb-12 md:pb-16">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface-dark/60 backdrop-blur-xl p-12 md:p-20 shadow-2xl flex flex-col items-center text-center gap-8">
        {/* pattern background */}
        <div className="absolute inset-0 bg-wavy-pattern opacity-40 z-0"></div>

        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent z-0"></div>

        {/* optional image overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay z-0"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=2560&auto=format&fit=crop)`,
          }}
        />

        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-6">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight flex flex-col">
            {data.title}
            <span className="text-primary">{data.title2}</span>
          </h2>

          <p className="text-lg md:text-xl text-slate-400 max-w-xl">
            {data.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
            <Button
              size="lg"
              className="hover:scale-105 shadow-[0_0_30px_rgba(124,92,255,0.4)]"
              to="/contact"
            >
              {data.buttonText}
            </Button>
            <Button size="lg" variant="secondary">
              {data.buttonText2}
            </Button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default CallToAction;
