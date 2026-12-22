import { clsx } from "clsx";
import Image from "next/image";

import type { JourneyStep } from "@/types";

export function InvestmentJourney({ steps }: { steps: JourneyStep[] }) {
  return (
    <section aria-labelledby="journey-title" className="bg-white">
      <div className="container-page pt-6 pb-16 lg:pt-[50px] lg:pb-[50px]">
        {/* Banner */}
        <div className="overflow-hidden rounded-sm bg-navy text-white lg:flex lg:h-[353px]">
          <div className="px-6 py-10 sm:px-[50px] lg:w-[540px] lg:shrink-0 lg:py-16">
            <p className="inline-block border-b border-brand pb-0.5 text-base font-medium tracking-tight text-brand">
              OUR INVESTMENT JOURNEY
            </p>
            <h2 id="journey-title" className="mt-5 text-3xl leading-tight font-medium tracking-tight sm:text-[40px] sm:leading-[60px]">
              Buy Your Dream Home with Confidence
            </h2>
            <p className="mt-6 max-w-[400px] text-sm leading-6 font-light">
              Finding the right home doesn&apos;t have to be complicated. Our team guides you from property search to
              home ownership.
            </p>
          </div>
          <div className="relative aspect-[580/351] lg:aspect-auto lg:flex-1">
            <Image
              src="/images/journey/banner.jpg"
              alt="InvestoXpert advisor discussing a project model with a young couple"
              fill
              sizes="(min-width: 1024px) 580px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Intro */}
        <div className="mx-auto mt-8 max-w-[414px] text-center">
          <p className="inline-block border-b border-brand px-1 pb-2 text-base font-light tracking-tight text-navy uppercase">
            Our Commitment. Your Growth.
          </p>
          <p className="mt-3 text-xs leading-5 text-navy">
            Our experts guide you through every stage with clear advice, honest support, and complete transparency.
          </p>
        </div>

        {/* Timeline: single column on mobile, alternating zig-zag with a centre rail on desktop */}
        <ol className="relative mx-auto mt-10 max-w-[1038px] space-y-12 lg:mt-8 lg:space-y-0">
          <span aria-hidden className="absolute top-0 bottom-12 left-1/2 hidden w-0.5 -translate-x-1/2 bg-black lg:block" />
          {steps.map((step, index) => (
            <JourneyStepItem key={step.title} step={step} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function JourneyStepItem({ step, index }: { step: JourneyStep; index: number }) {
  // Odd steps (1, 3, 5): image left, text right. Even steps (2, 4, 6): text left, image right.
  const textOnRight = index % 2 === 0;
  const number = String(index + 1).padStart(2, "0");

  return (
    <li
      className={clsx(
        "relative lg:grid lg:grid-cols-2 lg:gap-x-16 xl:gap-x-[105px]",
        index > 0 && (textOnRight ? "lg:mt-6" : "lg:-mt-[76px]"),
      )}
    >
      {/* Rail dot, aligned with the step heading */}
      <span
        aria-hidden
        className={clsx(
          "absolute left-1/2 hidden size-[9px] -translate-x-1/2 rounded-full bg-black lg:block",
          textOnRight ? "top-[33px]" : "top-[135px]",
        )}
      />

      <div
        className={clsx(
          "flex items-start gap-4 sm:gap-6",
          textOnRight ? "lg:col-start-2 lg:row-start-1" : "lg:col-start-1 lg:row-start-1 lg:mt-[102px] lg:flex-row-reverse lg:justify-end",
        )}
      >
        <div className="flex min-w-0 flex-1 gap-4 sm:gap-6">
          <span className="text-3xl leading-none tracking-tight text-black sm:text-[35px] sm:leading-[59px]">{number}</span>
          <div className="max-w-[285px]">
            <h3 className="text-lg leading-tight tracking-tight text-black sm:text-[21px] sm:leading-9">{step.title}</h3>
            <span aria-hidden className="mt-2 block h-px w-6 bg-[#111]" />
            <p className="mt-2 text-xs leading-5 font-medium tracking-tight text-black">{step.subtitle}</p>
            <p className="mt-2 text-[11px] leading-[19px] tracking-tight text-black">{step.description}</p>
          </div>
        </div>
        <Image src={step.icon} alt="" width={120} height={120} className="size-16 shrink-0 sm:size-24 xl:size-[120px]" />
      </div>

      <div
        className={clsx(
          "relative mt-5 aspect-[450/222] overflow-hidden rounded-[6.6px] lg:mt-0 lg:row-start-1",
          textOnRight ? "lg:col-start-1" : "lg:col-start-2",
        )}
      >
        <Image
          src={step.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 450px, 100vw"
          className="object-cover"
        />
      </div>
    </li>
  );
}
