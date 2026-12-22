"use client";

import { clsx } from "clsx";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

interface CarouselProps {
  children: ReactNode;
  label: string;
  /** "sides": arrows float left/right of the track (Insights). "end": single next-arrow column on the right (Events). */
  arrows?: "sides" | "end";
  className?: string;
  trackClassName?: string;
}

/**
 * Horizontal scroll-snap carousel.
 *
 * Content is server-rendered and scrolls natively (touch, trackpad, keyboard) with no JS;
 * this Client Component only adds the prev/next buttons and keeps their disabled state in sync.
 */
export function Carousel({ children, label, arrows = "sides", className, trackClassName }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [update]);

  const scroll = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const arrowClass =
    "size-10 shrink-0 place-items-center rounded-full bg-brand text-white shadow-[0_0_12px_rgb(229_26_75/0.45)] transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={clsx("relative", arrows === "end" && "flex items-center gap-4 lg:gap-7", className)}
    >
      {arrows === "sides" ? (
        <button
          type="button"
          onClick={() => scroll(-1)}
          disabled={!canPrev}
          aria-label="Previous"
          className={clsx(arrowClass, "absolute top-1/2 -left-3 z-10 hidden -translate-y-1/2 md:grid xl:-left-[50px]")}
        >
          <ArrowLeft className="size-5" strokeWidth={1.75} />
        </button>
      ) : null}

      <div
        ref={trackRef}
        tabIndex={0}
        className={clsx(
          // `relative` so absolutely positioned descendants (e.g. sr-only text) are clipped by the track.
          "scrollbar-none relative min-w-0 snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth focus-visible:outline-offset-4",
          arrows === "end" && "flex-1",
          trackClassName,
        )}
      >
        {children}
      </div>

      <button
        type="button"
        onClick={() => scroll(1)}
        disabled={!canNext}
        aria-label="Next"
        className={clsx(
          arrowClass,
          arrows === "sides" && "absolute top-1/2 z-10 hidden -translate-y-1/2 md:grid",
          arrows === "sides" && "-right-3 xl:-right-[50px]",
          arrows === "end" && "hidden md:grid",
        )}
      >
        <ArrowRight className="size-5" strokeWidth={1.75} />
      </button>
    </div>
  );
}
