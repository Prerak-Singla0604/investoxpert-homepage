import { Footer } from "@/components/layout/Footer";
import { Awards } from "@/components/sections/Awards";
import { ConsultationBanner } from "@/components/sections/ConsultationBanner";
import { ConversationCta } from "@/components/sections/ConversationCta";
import { DreamHomeCta } from "@/components/sections/DreamHomeCta";
import { ExploreMarkets } from "@/components/sections/ExploreMarkets";
import { Faq } from "@/components/sections/Faq";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { InvestmentJourney } from "@/components/sections/InvestmentJourney";
import { MarketInsights } from "@/components/sections/MarketInsights";
import { OurPresence } from "@/components/sections/OurPresence";
import { PastEvents } from "@/components/sections/PastEvents";
import { TrustedDevelopers } from "@/components/sections/TrustedDevelopers";
import { Values } from "@/components/sections/Values";
import { VideoTestimonials } from "@/components/sections/VideoTestimonials";
import { WhyInvestoXpert } from "@/components/sections/WhyInvestoXpert";
import { EventPopup } from "@/components/ui/EventPopup";
import {
  awards,
  cityMarkets,
  faqs,
  insights,
  journeySteps,
  offices,
  pastEvents,
  projects,
  stats,
  testimonials,
  trustedDevelopers,
  upcomingEvent,
  values,
  whyFeatures,
} from "@/data/homepage";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/**
 * The homepage is a Server Component.
 *
 * It reads the URL's search params (?filter=, ?city=, ?q=), which are only known when a request
 * arrives, so Next.js renders this page on the server for every request (dynamic SSR).
 * The Featured Projects section uses those values to filter the cards before the HTML is sent.
 */
export default async function HomePage({ searchParams }: { searchParams: SearchParams }) {
  const { filter, city, q } = await searchParams;

  return (
    <>
      <main>
        <Hero />
        <TrustedDevelopers developers={trustedDevelopers} />
        <FeaturedProjects
          projects={projects}
          filter={typeof filter === "string" ? filter : undefined}
          city={typeof city === "string" ? city : undefined}
          query={typeof q === "string" ? q : undefined}
        />
        <ExploreMarkets cities={cityMarkets} />
        <MarketInsights articles={insights} />
        <Awards awards={awards} />
        <ConsultationBanner />
        <WhyInvestoXpert features={whyFeatures} />
        <OurPresence offices={offices} stats={stats} />
        <VideoTestimonials testimonials={testimonials} />
        <PastEvents events={pastEvents} />
        <InvestmentJourney steps={journeySteps} />
        <Values values={values} />
        <DreamHomeCta />
        <ConversationCta />
        <Faq faqs={faqs} />
      </main>
      <Footer />
      <EventPopup event={upcomingEvent} />
    </>
  );
}
