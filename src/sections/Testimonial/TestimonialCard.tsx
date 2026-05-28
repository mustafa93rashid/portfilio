import { Quote } from "lucide-react";

type Testimonial = {
  id: string | number;
  quote: string;
  avatar: string;
  name: string;
  role: string;
};

type TestimonialCardProps = {
  testimonial: Testimonial;
};

const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  return (
    <article className="group relative flex min-h-[360px] flex-col gap-6 rounded-2xl border border-border-dark bg-surface-dark/40 p-8 backdrop-blur-sm transition-all hover:border-primary/50 md:p-10">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="relative z-10 text-primary">
        <span className=" opacity-80"><Quote /></span>
      </div>

      <p className="relative z-10 text-lg italic leading-relaxed text-slate-300 md:text-xl">
        "{testimonial.quote}"
      </p>

      <div className="relative z-10 mt-auto flex items-center gap-4">
        <div className="size-14 shrink-0 overflow-hidden rounded-full border border-primary/30 bg-primary/20">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="h-full w-full object-cover grayscale transition-all duration-300 hover:grayscale-0"
          />
        </div>

        <div>
          <h4 className="text-base font-bold text-white">{testimonial.name}</h4>
          <p className="text-sm text-slate-500">{testimonial.role}</p>
        </div>
      </div>
    </article>
  );
};

export default TestimonialCard;