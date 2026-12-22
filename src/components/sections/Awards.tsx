import { ArticleCard } from "@/components/ui/ArticleCard";
import { buttonClasses } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Article } from "@/types";

export function Awards({ awards }: { awards: Article[] }) {
  return (
    <section aria-labelledby="awards-title" className="bg-surface-cool">
      <div className="container-page pt-16 pb-10 lg:pt-[100px]">
        <SectionHeading
          id="awards-title"
          eyebrow="Award & Recognition"
          title="A Decade of Trust. A Legacy of Excellence."
          description="Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards."
          className="[&>h2]:text-[22px] sm:[&>h2]:text-[26px]"
        />

        <ul className="mt-2 grid gap-6 md:grid-cols-2 lg:gap-9">
          {awards.map((award) => (
            <li key={award.title}>
              <ArticleCard article={award} className="shadow-card-sm" />
            </li>
          ))}
        </ul>

        {/* All awards are already shown here; a full awards page is outside this assignment. */}
        <span
          aria-disabled="true"
          title="Coming soon"
          className={buttonClasses({ size: "sm", className: "mt-9 h-[34px] w-full cursor-not-allowed rounded-[5px] text-xs" })}
        >
          Click Here To View All
        </span>
      </div>
    </section>
  );
}
