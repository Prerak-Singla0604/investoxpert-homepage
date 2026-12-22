import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";

export function DreamHomeCta() {
  return (
    <section aria-labelledby="dream-home-title" className="overflow-hidden border-y border-line bg-surface-grey">
      <div className="container-page relative flex flex-col gap-10 py-16 lg:min-h-[582px] lg:flex-row lg:items-start lg:py-[100px]">
        <div className="relative z-10 lg:max-w-[600px] xl:max-w-[798px]">
          <h2
            id="dream-home-title"
            className="text-4xl leading-tight font-medium tracking-tight text-[#111] sm:text-5xl xl:text-[56px] xl:leading-[80px]"
          >
            Your Dream Home Is Just One Connection Away
          </h2>
          <p className="mt-6 max-w-[740px] text-base leading-7 text-[#111] sm:text-lg xl:text-xl xl:leading-[38px]">
            A personalized experience, expert guidance, and the right opportunities, all connected to help you invest
            with confidence.
          </p>
          <ButtonLink href="#contact" size="lg" className="mt-7 w-full max-w-[270px] justify-between rounded-lg px-3.5 sm:w-[270px]">
            Connect With Us Now <ArrowRight className="size-4" strokeWidth={2.25} aria-hidden />
          </ButtonLink>
        </div>

        <div className="relative mx-auto aspect-[822/562] w-full max-w-[411px] lg:absolute lg:top-[200px] lg:right-0 lg:mx-0 lg:w-[340px] xl:top-[196px] xl:-right-[105px] xl:w-[411px]">
          <Image
            src="/images/dream-home-family.webp"
            alt="A happy family sitting together holding a model house"
            fill
            sizes="(min-width: 1280px) 411px, (min-width: 1024px) 340px, 90vw"
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
