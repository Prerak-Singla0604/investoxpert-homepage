import Image from "next/image";

import { Header } from "@/components/layout/Header";
import { HeroSearch } from "./HeroSearch";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-black text-white">
      {/* The background photo is the largest element on first load, so it is preloaded. */}
      <Image
        src="/images/hero/hero-bg.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center] lg:left-[8.33%] lg:w-[91.67%]"
      />
      {/* Two gradient overlays from Figma keep the copy readable on the left. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(0_0_0/0.55)_0%,rgb(0_0_0/0.35)_45%,rgb(0_0_0/0.75)_100%)] lg:bg-[linear-gradient(90deg,#000_21%,rgb(0_0_0/0)_66%),linear-gradient(90deg,rgb(0_0_0/0.24)_14%,rgb(0_0_0/0)_100%)]"
      />

      <Header />

      <div className="container-page pt-16 pb-10 sm:pt-20 lg:pt-[86px] lg:pb-[106px]">
        <p className="text-base font-medium tracking-tight uppercase sm:text-2xl lg:text-[29px] lg:leading-[46px]">
          Trusted by 10,000+ Property Buyers
        </p>
        <h1 id="hero-title" className="mt-3 font-bold tracking-tight lg:mt-5">
          <span className="block text-6xl leading-none sm:text-7xl lg:text-[100px]">India’s</span>
          <span className="mt-1 block text-2xl leading-tight sm:text-[32px] sm:leading-[39px]">
            <span className="text-brand">#1</span> Real Estate Partner
          </span>
        </h1>
        <p className="mt-6 max-w-[480px] text-base leading-relaxed sm:text-lg lg:text-xl lg:leading-8">
          We don&apos;t just help you find a property. From identifying high-potential opportunities to supporting you
          beyond the purchase, InvestoXpert brings the expertise needed to help you invest with confidence all across
          India.
        </p>

        <div className="mt-10 lg:mt-[86px]">
          <HeroSearch />
        </div>
      </div>
    </section>
  );
}
