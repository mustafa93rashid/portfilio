import clsx from "clsx";
import type { ExperienceItem } from "../../data/experienceData";

interface TimelineItemProps {
  item: ExperienceItem;
}

const TimelineItem = ({ item }: TimelineItemProps) => {
  const isLeft = item.side === "left";

  return (
    <div

      className={clsx(
        "relative flex flex-col items-center justify-between w-full group",
        isLeft ? "md:flex-row" : "md:flex-row-reverse",
        "mb-16"
      )}
    >

      <div
        className={clsx(
          "hidden md:block w-[45%]",
          isLeft ? "text-right pr-8" : "text-left pl-8"
        )}
      >
        <span className="text-primary font-bold tracking-wider text-sm">
          {item.period}
        </span>

        <h4 className="text-xl font-bold mt-1 text-slate-100 group-hover:text-primary transition-colors uppercase">
          {item.title}
        </h4>

        <p className="text-sm text-slate-400 mt-1 uppercase">{item.company}</p>
      </div>

      <div
        className={clsx(
          "absolute left-4 md:left-1/2 size-4 rounded-full bg-[#0A0A0A] -translate-x-1/2 z-10 transition-colors border-2",
          item.highlighted
            ? "border-primary shadow-[0_0_15px_rgba(124,92,255,0.6)]"
            : "border-slate-700 group-hover:border-primary"
        )}
      />

      <div
        className={clsx(
          "w-full md:w-[45%] pl-12",
          isLeft ? "md:pl-8" : "md:pr-8 md:text-right"
        )}
      >
        <div className="md:hidden mb-2">
          <span className="text-primary font-bold text-sm tracking-wider">
            {item.period}
          </span>

          <h4 className="text-xl font-bold mt-1 text-slate-100 uppercase">
            {item.title}
          </h4>

          <p className="text-sm text-slate-400 mt-1 uppercase">
            {item.company}
          </p>
        </div>

        <div className="glass-card bg-[#14141499] backdrop-blur-[16px] border border-white/10 p-6 rounded-xl">
          <p className="text-slate-400">{item.description}</p>
        </div>
      </div>
    </div>
  );
};

export default TimelineItem;