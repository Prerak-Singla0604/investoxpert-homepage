import { clsx } from "clsx";
import { ArrowRight, Users } from "lucide-react";
import Image from "next/image";

import { buttonClasses } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import type { PastEvent } from "@/types";

export function PastEvents({ events }: { events: PastEvent[] }) {
  return (
    <section aria-labelledby="events-title" className="bg-white">
      <div className="mx-auto flex max-w-[1189px] flex-col gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:gap-7 lg:py-[100px] xl:px-0">
        <div className="lg:w-[254px] lg:shrink-0">
          <p className="text-sm font-semibold text-brand uppercase">Past Events</p>
          <h2 id="events-title" className="mt-2.5 text-xl leading-[29px] font-semibold text-black lg:max-w-[200px]">
            Meet, Learn &amp; Grow Together
          </h2>
          <p className="mt-5 text-[11px] leading-[17px] font-light text-black">
            We bring homebuyers, investors, and experts together through events that help you learn, connect, and make
            better property decisions.
          </p>
          {/* An events page is outside this assignment. */}
          <span
            aria-disabled="true"
            title="Coming soon"
            className={buttonClasses({ size: "sm", className: "mt-5 h-[34px] cursor-not-allowed gap-4 rounded-[5px] text-[11.5px]" })}
          >
            View All Events <ArrowRight className="size-3" strokeWidth={2.5} aria-hidden />
          </span>
        </div>

        <Carousel label="Past events" arrows="end" className="min-w-0 flex-1" trackClassName="flex gap-1.5">
          {events.map((event, index) => (
            <article
              key={event.title}
              className={clsx(
                "relative h-[193px] shrink-0 snap-start overflow-hidden rounded-[6.8px] bg-line",
                index === 0 ? "w-[80%] sm:w-[316px]" : "w-[55%] sm:w-[169px]",
              )}
            >
              <Image
                src={event.image}
                alt=""
                fill
                sizes={index === 0 ? "316px" : "169px"}
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent from-50% to-black" />
              <div className="absolute inset-x-2.5 bottom-2.5 text-white">
                <h3 className="max-w-[110px] text-[9px] leading-[11px] font-bold uppercase">{event.title}</h3>
                <p className="mt-1.5 text-[9px] font-light">{event.city}</p>
                <p className="mt-1.5 flex items-center gap-1 text-[9px]">
                  <Users className="size-3" strokeWidth={2.25} aria-hidden />
                  {event.attendees} Attendees
                </p>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
