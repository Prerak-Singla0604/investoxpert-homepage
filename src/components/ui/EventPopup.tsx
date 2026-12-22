"use client";

import { CalendarDays, Clock, MapPin, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

import type { EventDetails } from "@/types";

const OPEN_DELAY_MS = 1500;

/**
 * "Property Expo" announcement shown over the homepage.
 * A native <dialog> opened with showModal() handles focus, the Esc key and the dark backdrop.
 * Once it is closed, sessionStorage remembers that, so it doesn't open again in this browser session.
 */
export function EventPopup({ event }: { event: EventDetails }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const storageKey = `event-popup-dismissed:${event.id}`;

  useEffect(() => {
    if (sessionStorage.getItem(storageKey)) return;
    const timer = window.setTimeout(() => dialogRef.current?.showModal(), OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [storageKey]);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="event-title"
      aria-describedby="event-description"
      onClose={() => sessionStorage.setItem(storageKey, "1")}
      // A click on the backdrop lands on the <dialog> element itself.
      onClick={(clickEvent) => clickEvent.target === dialogRef.current && close()}
      className="m-auto w-[min(692px,calc(100vw-24px))] overflow-hidden rounded-lg bg-white p-0 shadow-2xl backdrop:bg-black/70 open:animate-[fade_250ms_ease-out]"
    >
      <div className="relative isolate min-h-[240px] overflow-hidden bg-[#050A12] text-white">
        <Image
          src={event.image}
          alt=""
          fill
          sizes="692px"
          className="-z-20 object-cover object-right max-sm:opacity-60 sm:left-auto! sm:w-[68%]!"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-[#050A12] from-35% via-[#050A12]/70 via-55% to-transparent" />
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 grid size-8 place-items-center rounded bg-white/85 text-ink transition hover:bg-white"
        >
          <X className="size-4" />
        </button>
        <div className="max-w-[260px] px-6 py-7">
          <p className="text-xs font-medium text-brand">{event.brand}</p>
          <h2 id="event-title" className="mt-4 text-[30px] leading-[34px] font-bold uppercase">
            {event.title}
          </h2>
          <p id="event-description" className="mt-3 text-xs leading-[18px] font-medium">
            {event.description}
          </p>
        </div>
      </div>

      <div className="grid gap-6 px-4 py-6 sm:grid-cols-[1fr_232px] sm:items-center sm:gap-8 sm:pr-[51px] sm:pl-4">
        <dl className="flex flex-col gap-5">
          {[
            { icon: CalendarDays, term: "Date", title: event.date, detail: event.weekday },
            { icon: Clock, term: "Time", title: event.time, detail: event.timezone },
            { icon: MapPin, term: "Venue", title: event.venue.city, detail: event.venue.address },
          ].map((row) => (
            <div key={row.term} className="flex items-start gap-3">
              <span aria-hidden className="grid size-[34px] shrink-0 place-items-center rounded bg-brand/10 text-brand">
                <row.icon className="size-[18px]" />
              </span>
              <div>
                <dt className="sr-only">{row.term}</dt>
                <dd className="text-[15px] leading-[22px] font-medium text-black">{row.title}</dd>
                <dd className="max-w-[260px] text-[11px] leading-[17px] text-black/60">{row.detail}</dd>
              </div>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-[30px] max-sm:gap-3">
          <a
            href="#contact"
            onClick={close}
            className="inline-flex h-11 items-center justify-center rounded-[3px] bg-brand text-sm font-medium text-white transition hover:bg-brand-dark"
          >
            Register Now
          </a>
          <button
            type="button"
            onClick={close}
            className="h-11 rounded-[3px] bg-[#7A7A7A] text-sm font-medium text-white transition hover:bg-[#6a6a6a]"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </dialog>
  );
}
