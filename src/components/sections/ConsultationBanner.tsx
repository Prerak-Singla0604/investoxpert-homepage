import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";

export function ConsultationBanner() {
  return (
    <section aria-labelledby="consultation-title" className="relative isolate overflow-hidden bg-[#1b130d] text-white">
      <Image src="/images/consultation-bg.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/25" />

      <div className="container-page flex min-h-[360px] flex-col justify-center py-16 lg:min-h-[465px] lg:pl-[95px]">
        <p className="text-lg font-medium uppercase tracking-tight text-white/85 sm:text-2xl lg:text-[26px]">
          Your Journey Starts Here
        </p>
        <h2 id="consultation-title" className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl lg:text-[42px]">
          Schedule a Free Consultation
        </h2>
        <p className="mt-5 max-w-[565px] text-sm leading-6 text-white/90">
          A home is more than just a place, it’s where your story begins. We’re here to listen, guide, and make your
          dream home a reality, step by step.
        </p>
        <ButtonLink href="#contact" size="sm" className="mt-12 self-start text-[11px] font-semibold">
          Contact Us
        </ButtonLink>
      </div>
    </section>
  );
}
