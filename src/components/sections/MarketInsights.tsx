import { ArticleCard } from "@/components/ui/ArticleCard";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Article } from "@/types";

export function MarketInsights({ articles }: { articles: Article[] }) {
  return (
    <section aria-labelledby="insights-title" className="border-t border-surface-cool bg-white">
      <div className="container-page py-16 lg:pt-[100px] lg:pb-[100px]">
        <SectionHeading
          id="insights-title"
          eyebrow="Market Intelligence"
          title="Insights That Move Markets"
          description="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate."
          className="[&>p:first-child]:text-[17px]"
        />

        <Carousel label="Market insights" arrows="sides" className="mt-6">
          {/*
            Mobile/tablet: one row of swipeable cards. Desktop: a 2x2 grid per "page",
            filled column by column (grid-flow-col), so extra articles add pages to the right.
          */}
          <ul className="grid auto-cols-[88%] grid-flow-col gap-4 px-0.5 py-2.5 sm:auto-cols-[calc(50%-12px)] sm:gap-6 lg:auto-cols-[calc(50%-18px)] lg:grid-rows-2 lg:gap-9">
            {articles.map((article) => (
              <li key={article.title} className="snap-start">
                <ArticleCard article={article} className="shadow-card-sm" />
              </li>
            ))}
          </ul>
        </Carousel>
      </div>
    </section>
  );
}
