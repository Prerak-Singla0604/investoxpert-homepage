import { ArrowRight, CalendarDays, Phone } from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { contact } from "@/data/homepage";

export function ConversationCta() {
  return (
    <section aria-labelledby="conversation-title" className="overflow-hidden bg-white">
      <div className="mx-auto max-w-[1440px] lg:flex lg:min-h-[441px] lg:items-stretch">
        <div className="px-5 pt-16 sm:px-8 lg:w-[55%] lg:shrink-0 lg:pt-[50px] lg:pr-6 lg:pl-8 xl:pr-0 xl:pl-[120px]">
          <p className="flex items-center gap-3 text-sm font-semibold text-brand uppercase">
            <span aria-hidden className="h-px w-6 bg-brand" />
            Frequently Asked Questions
          </p>
          <h2
            id="conversation-title"
            className="mt-12 text-3xl leading-tight font-semibold text-black sm:text-4xl xl:text-5xl xl:leading-[60px]"
          >
            Every Great Investment Starts With <span className="text-[#E41D25]">A Conversation</span>
          </h2>
          <p className="mt-10 max-w-[656px] text-base leading-[30px] font-light text-black">
            Whether you&apos;re buying your first home or expanding your portfolio, connect with our advisors to
            discover opportunities aligned with your goals.
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#contact" className="uppercase">
              <CalendarDays className="size-4" aria-hidden />
              Schedule a Free Consultation
              <ArrowRight className="size-4" strokeWidth={2.25} aria-hidden />
            </ButtonLink>
            <ButtonLink href={contact.phoneHref} variant="secondary" className="uppercase">
              <Phone className="size-4 fill-white" strokeWidth={0} aria-hidden />
              Talk to an Investment Advisor
            </ButtonLink>
          </div>
        </div>

        <div className="relative mt-12 aspect-[654/440] lg:mt-0 lg:aspect-auto lg:flex-1">
          <Image
            src="/images/conversation.jpg"
            alt="Advisors meeting clients at an InvestoXpert property event"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

    </section>
  );
}
