import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { CityMarket } from "@/types";

export function ExploreMarkets({ cities }: { cities: CityMarket[] }) {
  return (
    <section aria-labelledby="markets-title" className="bg-white">
      <div className="container-page pb-16 lg:pt-[100px] lg:pb-[100px]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-base font-medium text-brand">Explore Market</p>
            <h2 id="markets-title" className="mt-2 text-xl font-medium text-ink">
              Fastest Growing Real Estate Markets in India
            </h2>
          </div>
          <p className="max-w-[440px] text-sm leading-6 font-light text-[#A7A7A7] lg:text-base">
            Explore high potential cities driving India’s real estate growth and investment returns.
          </p>
        </div>

        <ul className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pt-1 pb-8 scrollbar-none sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5 lg:gap-2.5 lg:pb-0">
          {cities.map((city) => (
            <li key={city.name} className="w-[62%] shrink-0 snap-start sm:w-auto">
              <article className="overflow-hidden rounded bg-white shadow-card-sm">
                <div className="relative h-[124px]">
                  <Image
                    src={city.image}
                    alt={`${city.name} skyline`}
                    fill
                    sizes="(min-width: 1024px) 216px, (min-width: 640px) 33vw, 62vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-4 pt-2 pb-3">
                  <h3 className="text-base font-medium text-black">{city.name}</h3>
                  <p className="mt-2 text-xs">
                    <span className="font-light text-[#8D8D8D]">Avg Price</span>
                    <span className="ml-2.5 font-medium text-[#605F61]">₹ {city.avgPricePerSqFt.toLocaleString("en-IN")}/</span>
                    <span className="font-light text-[#8D8D8D]"> sq. ft.</span>
                  </p>
                  <Link
                    // City pages are outside this assignment, so this searches Featured Projects for the city.
                    href={`/?q=${encodeURIComponent(city.name)}#featured-projects`}
                    className="mt-2 flex h-[30px] items-center justify-between rounded border border-line px-3 text-xs font-medium text-[#A4A4A4] transition-colors hover:border-brand hover:text-brand"
                  >
                    Explore {city.name}
                    <ArrowRight className="size-3.5" strokeWidth={1.75} aria-hidden />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
