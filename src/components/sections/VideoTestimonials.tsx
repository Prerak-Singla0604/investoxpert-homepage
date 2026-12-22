import { Play } from "lucide-react";

import type { Testimonial } from "@/types";
import { TestimonialViewer } from "./TestimonialViewer";

export function VideoTestimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section aria-labelledby="testimonials-title" className="bg-night text-white">
      <div className="container-page flex flex-col gap-10 py-16 xl:flex-row xl:items-center xl:gap-[33px] lg:py-[100px]">
        <div className="xl:w-[243px] xl:shrink-0">
          <p className="text-lg leading-[27px] tracking-tight uppercase">Video Testimonials</p>
          <h2 id="testimonials-title" className="text-[32px] leading-[45px] tracking-tight xl:max-w-[201px]">
            Their Stories Say It Best
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-[21px] font-medium tracking-tight xl:max-w-[201px]">
            Hear from the families and investors who trusted us with one of life&apos;s most important decisions.
          </p>
          {/* There are no video files in the design, so this is a placeholder. */}
          <span
            aria-disabled="true"
            title="Coming soon"
            className="mt-6 inline-flex cursor-not-allowed items-center gap-4 text-base font-medium"
          >
            <span className="grid size-[41px] place-items-center rounded-full border-[0.3px] border-white/50 bg-white/15">
              <Play className="ml-0.5 size-4 fill-white text-white" aria-hidden />
            </span>
            Watch All Stories
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <TestimonialViewer testimonials={testimonials} />
        </div>
      </div>
    </section>
  );
}
