import Image from "next/image";

import type { Developer } from "@/types";

export function TrustedDevelopers({ developers }: { developers: Developer[] }) {
  return (
    <section aria-label="Our trusted developers" className="bg-surface">
      <div className="mx-auto flex max-w-[1131px] flex-col items-center gap-6 px-5 py-8 sm:px-8 lg:h-[120px] lg:flex-row lg:gap-10 lg:py-0 xl:px-0">
        <div className="flex items-center gap-10">
          <p className="max-w-[90px] text-center text-xs leading-[18px] font-semibold text-[#1A1A18] uppercase lg:text-left">
            Our Trusted Developers
          </p>
          <span aria-hidden className="hidden h-10 w-px bg-black lg:block" />
        </div>

        <ul className="flex flex-1 flex-wrap items-center justify-center gap-x-8 gap-y-6 lg:flex-nowrap lg:justify-between lg:gap-4">
          {developers.map((developer) => (
            <li key={developer.name} className="shrink-0">
              <Image
                src={developer.logo}
                alt={developer.name}
                width={developer.width}
                height={developer.height}
                className="h-auto w-auto"
                style={{ maxHeight: developer.height }}
              />
            </li>
          ))}
          <li>
            <a
              href="#featured-projects"
              className="inline-flex h-10 items-center rounded-[7px] border border-black px-4 text-xs whitespace-nowrap text-black transition-colors hover:bg-black hover:text-white"
            >
              &amp; 50+ More
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
