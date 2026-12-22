import Image from "next/image";

import type { Value } from "@/types";

export function Values({ values }: { values: Value[] }) {
  return (
    <section id="about" aria-labelledby="values-title" className="scroll-mt-6 bg-white">
      <div className="container-page pt-10 pb-16 lg:pt-[50px] lg:pb-[50px]">
        <div className="lg:relative">
          <div className="lg:flex lg:justify-between lg:px-[13px]">
            <div className="lg:w-[419px]">
              <h2 id="values-title" className="text-4xl leading-tight font-medium tracking-tight text-black lg:text-[44px] lg:leading-[70px]">
                What We Stand For
              </h2>
              <span aria-hidden className="mt-1 block h-[3px] w-[50px] bg-black/50" />
              <p className="mt-4 text-base leading-[26px] font-medium tracking-tight text-black/50 lg:text-[16.6px]">
                Guiding every interaction, every relationship, every outcome.
              </p>
            </div>
            <div className="relative mt-8 aspect-[640/533] overflow-hidden lg:mt-0 lg:w-[56%] lg:-mr-[13px] xl:w-[640px] lg:aspect-auto lg:h-[473px]">
              <Image
                src="/images/values-team.jpg"
                alt="The InvestoXpert team"
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* On desktop the cards overlap the bottom of the team photo, as in the design. */}
          <ul className="relative mt-6 grid grid-cols-1 overflow-hidden rounded-xl bg-[#FFFDFB] shadow-card min-[480px]:grid-cols-2 lg:-mt-[70px] xl:w-[1073px] lg:grid-cols-4">
            {values.map((value, index) => (
              <li key={value.title} className="relative flex flex-col items-center px-8 pt-11 pb-11 text-center">
                {index > 0 ? (
                  <span aria-hidden className="absolute top-[27px] bottom-[27px] left-0 hidden w-[0.7px] bg-black/50 lg:block" />
                ) : null}
                <Image src={value.icon} alt="" width={56} height={56} className="size-[53px]" />
                <h3 className="mt-4 text-base leading-[26px] font-medium tracking-tight text-black uppercase">{value.title}</h3>
                <p className="mt-4 max-w-[200px] text-xs leading-[19px] font-light tracking-tight text-black">
                  {value.description}
                </p>
                <span aria-hidden className="mt-4 block h-[3px] w-[50px] bg-black/50" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
