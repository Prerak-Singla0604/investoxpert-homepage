"use client";

import { clsx } from "clsx";
import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import type { Testimonial } from "@/types";

/**
 * Client Component for the testimonial switcher: the only state is which story is featured.
 * The section heading and copy around it are rendered on the server.
 */
export function TestimonialViewer({ testimonials }: { testimonials: Testimonial[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = testimonials[activeIndex];
  // The stories in the side list: every testimonial except the featured one (keeping its index).
  const otherStories = testimonials
    .map((testimonial, index) => ({ testimonial, index }))
    .filter(({ index }) => index !== activeIndex);

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-[34px]">
      {/* Featured story */}
      <div className="w-full lg:w-[528px] lg:shrink-0">
        <figure className="overflow-hidden rounded-lg border-[0.7px] border-white" aria-live="polite">
          <div className="relative aspect-[528/252]">
            <Image
              key={current.image}
              src={current.image}
              alt={`${current.name}, InvestoXpert client from ${current.city}`}
              fill
              sizes="(min-width: 1024px) 528px, 100vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-black/40" />
            <span
              aria-hidden
              className="absolute top-1/2 left-1/2 grid size-[69px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[0.8px] border-white/50 bg-white/20 backdrop-blur-sm"
            >
              <Play className="ml-1 size-7 fill-white text-white" />
            </span>
          </div>
          <figcaption className="px-6 pt-3 pb-5 sm:px-[35px]">
            <blockquote className="text-xs leading-[18px] font-medium tracking-tight">
              {current.quote ? `“${current.quote}”` : `Watch how ${current.name} found the right home in ${current.city}.`}
            </blockquote>
            <p className="mt-2.5 text-xs leading-3 font-bold tracking-tight">
              — {current.name},{" "}
              <span className="block font-medium italic sm:inline">
                {current.role ?? "InvestoXpert client"}, {current.city}
              </span>
            </p>
          </figcaption>
        </figure>

        <div className="mt-2 flex justify-center gap-3" role="group" aria-label="Choose testimonial">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show story from ${testimonial.name}`}
              aria-pressed={index === activeIndex}
              className="grid size-6 place-items-center"
            >
              <span
                className={clsx(
                  "size-2 rounded-full transition-colors",
                  index === activeIndex ? "bg-brand" : "bg-line hover:bg-white",
                )}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Other stories */}
      <ul className="grid gap-4 sm:grid-cols-3 lg:w-[282px] lg:shrink-0 lg:grid-cols-1">
        {otherStories.map(({ testimonial, index }) => (
          <li key={testimonial.name}>
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group flex h-[98px] w-full overflow-hidden rounded-[3.3px] border-[1.7px] border-[#312B2B] bg-night-card text-left transition-colors hover:border-brand"
            >
              <span className="relative h-full w-[100px] shrink-0">
                <Image src={testimonial.image} alt="" fill sizes="100px" className="object-cover" />
                <span className="absolute inset-0 bg-black/20" />
                <span className="absolute right-1.5 bottom-1.5 grid size-[31px] place-items-center rounded-full border-[0.4px] border-white/50 bg-white/20 backdrop-blur-sm">
                  <Play className="ml-0.5 size-3 fill-white text-white" aria-hidden />
                </span>
              </span>
              <span className="flex flex-col justify-center px-3.5">
                <span className="text-sm leading-5 font-bold tracking-tight">{testimonial.name}</span>
                <span className="text-[11px] leading-6 font-medium tracking-tight">
                  InvestoXpert in <span className="text-brand">{testimonial.city}</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
