import { useMemo, useState, type ReactNode } from "react";
import clsx from "clsx";
import CarouselControls from "./CarouselControls";
import CarouselDots from "./CarouselDots";

type CarouselProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  className?: string;
  trackClassName?: string;
  slideClassName?: string;
  showControls?: boolean;
  showDots?: boolean;
  controlsClassName?: string;
  dotsClassName?: string;
  prevLabel?: string;
  nextLabel?: string;
  initialIndex?: number;
};

const Carousel = <T,>({
  items,
  renderItem,
  className,
  trackClassName,
  slideClassName,
  showControls = true,
  showDots = true,
  controlsClassName,
  dotsClassName,
  prevLabel = "Prev",
  nextLabel = "Next",
  initialIndex = 0,
}: CarouselProps<T>) => {
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const lastIndex = useMemo(() => items.length - 1, [items.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? lastIndex : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === lastIndex ? 0 : prev + 1));
  };

  if (!items.length) return null;

  return (
    <div className={clsx("mx-auto", className)}>
      <div className="relative overflow-hidden rounded-2xl">
        <div
          className={clsx(
            "flex transition-transform duration-500 ease-in-out",
            trackClassName
          )}
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {items.map((item, index) => (
            <div
              key={index}
              className={clsx("w-full shrink-0", slideClassName)}
            >
              {renderItem(item, index)}
            </div>
          ))}
        </div>
      </div>

      {(showControls || showDots) && (
        <div className="mt-8 flex flex-col items-center justify-center gap-4">
          {showControls && (
            <CarouselControls
              onPrev={handlePrev}
              onNext={handleNext}
              prevLabel={prevLabel}
              nextLabel={nextLabel}
              className={controlsClassName}
            />
          )}

          {showDots && (
            <CarouselDots
              count={items.length}
              activeIndex={activeIndex}
              onDotClick={setActiveIndex}
              className={dotsClassName}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Carousel;