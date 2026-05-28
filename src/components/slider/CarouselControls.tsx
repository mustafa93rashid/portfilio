import clsx from "clsx";

type CarouselControlsProps = {
  onPrev: () => void;
  onNext: () => void;
  prevLabel?: string;
  nextLabel?: string;
  className?: string;
};

const CarouselControls = ({
  onPrev,
  onNext,
  prevLabel = "Prev",
  nextLabel = "Next",
  className,
}: CarouselControlsProps) => {
  return (
    <div className={clsx("flex items-center gap-3", className)}>
      <button
        type="button"
        onClick={onPrev}
        className="rounded-full border border-border-dark bg-surface-dark px-5 py-2 text-sm font-medium text-slate-300 transition-all hover:border-primary/50 hover:text-white"
      >
        {prevLabel}
      </button>

      <button
        type="button"
        onClick={onNext}
        className="rounded-full border border-border-dark bg-surface-dark px-5 py-2 text-sm font-medium text-slate-300 transition-all hover:border-primary/50 hover:text-white"
      >
        {nextLabel}
      </button>
    </div>
  );
};

export default CarouselControls;