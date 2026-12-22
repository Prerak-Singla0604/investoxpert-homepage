import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";

import type { FaqItem } from "@/types";

export function Faq({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section aria-labelledby="faq-title" className="bg-white">
      <div className="mx-auto max-w-[1218px] px-5 pt-10 pb-16 sm:px-8 lg:pb-[50px] xl:px-0">
        <div className="flex flex-col gap-8 rounded bg-surface-faq px-5 py-8 lg:flex-row lg:items-center lg:gap-[30px] lg:px-5 lg:py-8">
          <div className="flex items-center gap-6 lg:w-[436px] lg:shrink-0 lg:border-r lg:border-[#DDD] lg:pr-5">
            <Image src="/images/icons/faq-question.svg" alt="" width={116} height={116} className="size-20 sm:size-[116px]" />
            <div>
              <h2 id="faq-title" className="text-[19px] leading-7 font-medium text-black">
                Still have questions?
              </h2>
              <p className="mt-2 text-xs leading-[22px] font-light text-black">
                Explore answers to some of the most common queries from investors like you.
              </p>
              <a
                href="#faqs"
                className="mt-4 inline-flex items-center gap-4 text-[13px] font-medium text-brand hover:underline"
              >
                VIEW ALL FAQs <ArrowRight className="size-3.5" strokeWidth={2.5} aria-hidden />
              </a>
            </div>
          </div>

          {/* Native <details> accordion: works without JS; `name` makes the items mutually exclusive. */}
          <div id="faqs" className="flex-1 divide-y divide-[#DDD] lg:pr-12">
            {faqs.map((faq) => (
              <details key={faq.question} name="faq" className="group py-2.5 first:pt-0 last:pb-0">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[15px] leading-6 font-light text-black sm:text-base [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <Plus
                    className="mt-1 size-3 shrink-0 text-brand transition-transform duration-200 group-open:rotate-45"
                    strokeWidth={3}
                    aria-hidden
                  />
                </summary>
                <p className="pt-2 pr-8 text-sm leading-6 font-light text-black/60">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
