import { clsx } from "clsx";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/types";

const FILTERS = [
  { id: "newest", label: "Newest" },
  { id: "highest-roi", label: "Highest ROI" },
  { id: "luxury", label: "Luxury" },
  { id: "ready-to-move", label: "Ready To Move" },
  { id: "under-construction", label: "Under Construction" },
];

const CITIES = ["Gurgaon", "Noida"];

interface FeaturedProjectsProps {
  projects: Project[];
  filter?: string;
  city?: string;
  query?: string;
}

interface ActiveOptions {
  filter?: string;
  city?: string;
  query?: string;
}

/**
 * Server Component: the filter chips, the city menu and the hero search all change the URL,
 * and the page passes those values in here. The cards are filtered on the server, so the
 * filtering code never reaches the browser and the chips work even without JavaScript.
 */
export function FeaturedProjects({ projects, filter, city, query }: FeaturedProjectsProps) {
  // Ignore anything in the URL that isn't a known option.
  const active: ActiveOptions = {
    filter: FILTERS.some((option) => option.id === filter) ? filter : undefined,
    city: city && CITIES.includes(city) ? city : undefined,
    query: query?.trim().slice(0, 80) || undefined,
  };

  const visibleProjects = filterProjects(projects, active);
  const hasActiveFilters = Boolean(active.filter || active.city || active.query);

  return (
    <section id="featured-projects" aria-labelledby="featured-title" className="scroll-mt-6 bg-white">
      <div className="container-page py-16 lg:pt-[100px] lg:pb-[100px]">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-[15px] font-medium text-brand">Featured Projects</p>
            <div className="mt-0.5 flex items-center gap-1">
              <h2 id="featured-title" className="text-xl font-medium text-ink sm:text-2xl">
                {active.query ? `Results for “${active.query}”` : `Featured Projects in ${active.city ?? "NCR"}`}
              </h2>
              <CityMenu active={active} />
            </div>
            <p className="mt-0.5 font-inter text-xs font-medium text-[#A7A7A7]">
              Curated opportunities matching your search.
            </p>
          </div>

          <nav aria-label="Filter projects" className="-mx-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 scrollbar-none">
            <ul className="flex items-center gap-3 lg:gap-5">
              {FILTERS.map((option) => {
                const isActive = active.filter === option.id;
                return (
                  <li key={option.id}>
                    <Link
                      // Clicking the active chip again removes the filter.
                      href={buildUrl({ ...active, filter: isActive ? undefined : option.id })}
                      scroll={false}
                      aria-current={isActive ? "true" : undefined}
                      className={clsx(
                        "inline-flex h-[30px] items-center rounded-[3px] px-3 font-inter text-[10px] font-medium whitespace-nowrap transition-colors",
                        isActive
                          ? "bg-brand text-white"
                          : "border-[1.5px] border-[#EBEDED] text-[#111] hover:border-brand hover:text-brand",
                      )}
                    >
                      {option.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/#featured-projects"
                  scroll={false}
                  className="ml-1 inline-flex items-center gap-3 text-xs font-medium whitespace-nowrap text-brand hover:underline"
                >
                  View All Projects <ArrowRight className="size-3.5" strokeWidth={2.5} aria-hidden />
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {visibleProjects.length > 0 ? (
          <ul className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pt-2 pb-8 scrollbar-none sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4 lg:pb-0">
            {visibleProjects.map((project, index) => (
              <li key={project.slug} className="w-[78%] shrink-0 snap-start sm:w-auto lg:min-h-[300px]">
                <ProjectCard project={project} highlight={index === 0} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 rounded-[10px] border border-dashed border-line px-6 py-12 text-center">
            <p className="text-base font-medium text-ink-soft">No projects match these filters yet.</p>
            <p className="mt-1 text-sm text-muted">Try another filter, or talk to an advisor for off-market options.</p>
            {hasActiveFilters ? (
              <Link
                href="/#featured-projects"
                scroll={false}
                className="mt-4 inline-block text-sm font-medium text-brand hover:underline"
              >
                Clear filters
              </Link>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}

function filterProjects(projects: Project[], { filter, city, query }: ActiveOptions): Project[] {
  let result = city ? projects.filter((project) => project.city === city) : [...projects];

  if (query) {
    const search = query.toLowerCase();
    result = result.filter((project) =>
      [project.name, project.location, project.city, project.developer].some((field) =>
        field.toLowerCase().includes(search),
      ),
    );
  }

  if (filter === "newest") result.sort((a, b) => b.launchedAt.localeCompare(a.launchedAt));
  if (filter === "highest-roi") result.sort((a, b) => b.incrementScore - a.incrementScore);
  if (filter === "luxury") result = result.filter((project) => project.tag === "Luxury" || project.priceLakhs >= 300);
  if (filter === "ready-to-move" || filter === "under-construction") {
    result = result.filter((project) => project.status === filter);
  }

  return result;
}

/** Builds a URL like `/?filter=luxury&city=Noida#featured-projects`. */
function buildUrl({ filter, city, query }: ActiveOptions) {
  const params = new URLSearchParams();
  if (filter) params.set("filter", filter);
  if (city) params.set("city", city);
  if (query) params.set("q", query);
  const queryString = params.toString();
  return `${queryString ? `/?${queryString}` : "/"}#featured-projects`;
}

/** City dropdown built on <details>/<summary>, so it opens without any JavaScript. */
function CityMenu({ active }: { active: ActiveOptions }) {
  const options = [{ label: "All NCR", city: undefined }, ...CITIES.map((city) => ({ label: city, city }))];

  return (
    <details className="group relative">
      <summary
        className="grid size-8 cursor-pointer list-none place-items-center rounded-full text-brand hover:bg-brand/10 [&::-webkit-details-marker]:hidden"
        aria-label="Choose city"
      >
        <svg viewBox="0 0 20 12" className="size-5 transition-transform group-open:rotate-180" aria-hidden>
          <path d="M0 0h20L10 12z" fill="currentColor" />
        </svg>
      </summary>
      <ul className="absolute top-full left-0 z-20 mt-1 w-40 overflow-hidden rounded-md bg-white py-1 text-sm shadow-card ring-1 ring-black/5">
        {options.map((option) => (
          <li key={option.label}>
            <Link
              href={buildUrl({ ...active, city: option.city })}
              scroll={false}
              className="flex items-center justify-between px-3 py-2 text-ink-soft hover:bg-surface"
            >
              {option.label}
              {active.city === option.city ? <Check className="size-4 text-brand" aria-hidden /> : null}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
