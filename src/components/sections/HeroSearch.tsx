"use client";

import { clsx } from "clsx";
import { ChevronDown, Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const TABS = [
  { id: "buy", label: "Buy", placeholder: "Search by location, project, builder, PIN code, or ask AI..." },
  { id: "rent", label: "Rent", placeholder: "Search rentals by locality, project or PIN code..." },
  { id: "ai", label: "AI", placeholder: "Ask AI, e.g. \"3 BHK under 3 Cr in Gurgaon\"" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/**
 * Client Component: it keeps the selected tab in state and handles the form submit.
 *
 * Submitting navigates to `/?q=…`. The server then renders the page again with the search
 * applied to Featured Projects. Because it is a normal GET form, it also works before JavaScript loads.
 */
export function HeroSearch() {
  const router = useRouter();
  const [selectedTabId, setSelectedTabId] = useState<TabId>("buy");
  const selectedTab = TABS.find((tab) => tab.id === selectedTabId) ?? TABS[0];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const searchText = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    const url = searchText ? `/?q=${encodeURIComponent(searchText)}` : "/";
    router.push(`${url}#featured-projects`, { scroll: false });
    document.getElementById("featured-projects")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label="Search mode"
        className="grid w-full grid-cols-3 overflow-hidden rounded-t-lg border border-b-0 border-white/50 backdrop-blur-xl sm:w-[496px]"
      >
        {TABS.map((tab) => {
          const selected = tab.id === selectedTabId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setSelectedTabId(tab.id)}
              className={clsx(
                "flex h-12 items-center justify-center gap-2 text-lg font-medium transition-colors sm:h-[68px] sm:text-2xl",
                selected ? "bg-white/50 text-white" : "text-white/70 hover:text-white",
                !selected && (tab.id === "ai" ? "bg-white/10" : "bg-white/20"),
              )}
            >
              {tab.label}
              {tab.id === "ai" ? <Sparkles className="size-5 sm:size-6" strokeWidth={1.5} aria-hidden /> : null}
            </button>
          );
        })}
      </div>

      <form
        action="/"
        method="get"
        onSubmit={handleSubmit}
        role="search"
        className="flex flex-col gap-5 rounded-b-lg bg-white p-5 shadow-xl sm:rounded-tr-lg md:flex-row md:items-center md:gap-0 md:px-7 md:py-6 lg:py-[42px]"
      >
        <label className="flex flex-col md:w-[234px] md:shrink-0 lg:w-[266px] lg:pl-8">
          <span className="text-base font-medium text-slate/70 lg:text-[22px] lg:leading-[33px]">Type</span>
          <span className="relative mt-1">
            <select
              name="type"
              defaultValue="residential"
              className="w-full cursor-pointer appearance-none bg-transparent pr-10 text-lg font-medium text-slate outline-none lg:text-2xl"
            >
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="plots">Plots</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-2 size-6 -translate-y-1/2 text-slate lg:size-7"
              strokeWidth={1.75}
              aria-hidden
            />
          </span>
        </label>

        <span aria-hidden className="hidden h-10 w-px shrink-0 bg-[#E0DEF7] md:block" />

        <label className="flex min-w-0 flex-1 flex-col md:px-6 lg:px-[42px]">
          <span className="text-base font-medium text-slate/70 lg:text-[22px] lg:leading-[33px]">Where</span>
          <span className="mt-2 flex items-center gap-3 border-b border-line pb-2 md:border-0 md:pb-0">
            <Search className="size-5 shrink-0 text-black/60 lg:size-6" strokeWidth={1.75} aria-hidden />
            <input
              name="q"
              type="search"
              placeholder={selectedTab.placeholder}
              aria-label={`${selectedTab.label} search`}
              className="min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-black/40 lg:text-xs"
            />
            <Sparkles className="size-4 shrink-0 text-black/60" strokeWidth={1.5} aria-hidden />
          </span>
        </label>

        <span aria-hidden className="hidden h-10 w-px shrink-0 bg-[#E0DEF7] md:block" />

        <button
          type="submit"
          className="h-12 shrink-0 rounded-lg bg-brand px-8 text-base font-medium text-white transition-colors hover:bg-brand-dark md:ml-2 lg:h-[76px] lg:w-[264px] lg:text-xl"
        >
          Browse Properties
        </button>
      </form>
    </div>
  );
}
