import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Feature } from "@/types";

export function WhyInvestoXpert({ features }: { features: Feature[] }) {
  return (
    <section aria-labelledby="why-title" className="bg-surface-warm">
      <div className="container-page flex flex-col gap-10 py-16 lg:flex-row lg:justify-between lg:gap-16 lg:py-[100px]">
        <div className="lg:w-[230px] lg:shrink-0">
          <p className="text-xs font-medium tracking-wide text-brand uppercase">Why InvestoXpert</p>
          <h2 id="why-title" className="mt-2 text-xl leading-[31px] font-medium text-ink sm:text-[21px]">
            Why Thousands Trust InvestoXpert
          </h2>
          <p className="mt-2 max-w-md text-xs leading-[18px] font-light text-ink">
            Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make
            informed real estate decisions with confidence.
          </p>
          <Link
            href="#about"
            className="mt-3 inline-flex items-center gap-3 text-[11px] font-medium text-black hover:text-brand"
          >
            Know more about us <ArrowRight className="size-3.5 text-brand" strokeWidth={2.5} aria-hidden />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-[18px] min-[480px]:grid-cols-2 lg:w-[765px] lg:grid-cols-4">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="rounded-md border-[0.2px] border-[#DDD] bg-white px-[18px] pt-[18px] pb-6 shadow-card-sm"
            >
              <Image src={feature.icon} alt="" width={48} height={48} className="size-12" />
              <h3 className="mt-2 text-[12.5px] leading-[19px] font-semibold tracking-tight text-[#111]">
                {feature.title}
              </h3>
              <p className="mt-2 text-xs leading-[18px] font-light tracking-tight text-[#111]">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
