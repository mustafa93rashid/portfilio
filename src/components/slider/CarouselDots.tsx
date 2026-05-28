import clsx from "clsx";

type CarouselDotsProps = {
  count: number;
  activeIndex: number;
  onDotClick: (index: number) => void;
  className?: string;
};

const CarouselDots = ({
  count,
  activeIndex,
  onDotClick,
  className,
}: CarouselDotsProps) => {
  return (
    <div className={clsx("flex items-center gap-2", className)}>
      {Array.from({ length: count }).map((_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Go to slide ${index + 1}`}
          onClick={() => onDotClick(index)}
          className={clsx(
            "h-2.5 rounded-full transition-all duration-300",
            activeIndex === index
              ? "w-8 bg-primary"
              : "w-2.5 bg-slate-600 hover:bg-slate-400"
          )}
        />
      ))}
    </div>
  );
};

export default CarouselDots;