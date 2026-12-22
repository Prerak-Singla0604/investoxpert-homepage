import { clsx } from "clsx";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/types";

/** 497 -> "₹ 4.97 Cr", 55 -> "₹ 55 Lakhs" */
function formatPrice(lakhs: number) {
  return lakhs >= 100 ? `₹ ${Number((lakhs / 100).toFixed(2))} Cr` : `₹ ${lakhs} Lakhs`;
}

/** `highlight` mirrors the design, where the first card shows the active (red) button. */
export function ProjectCard({ project, highlight = false }: { project: Project; highlight?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-white shadow-card">
      <div className="relative h-[126px] shrink-0">
        <Image
          src={project.image}
          alt={`${project.name}, ${project.location}`}
          fill
          sizes="(min-width: 1024px) 256px, (min-width: 640px) 50vw, 90vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/30 to-transparent" />
        <span className="absolute top-2 left-4 rounded-[5px] bg-white px-3 py-1.5 font-inter text-[10px] leading-none font-medium text-[#4D402D]">
          {project.tag}
        </span>
        <span className="absolute bottom-0 left-4 grid h-[23px] w-[47px] place-items-center rounded-t-[3px] bg-white">
          <Image src={project.developerLogo} alt={project.developer} width={40} height={20} className="h-auto max-h-5 w-auto max-w-[40px]" />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pt-2 pb-2.5">
        <h3 className="text-base leading-6 font-medium text-ink-soft">{project.name}</h3>
        <p className="mt-1.5 text-xs text-subtle">{project.location}</p>
        <p className="mt-2 font-inter text-base font-medium text-ink-soft">
          {formatPrice(project.priceLakhs)}*{" "}
          <span className="text-xs text-subtle">Onwards</span>
        </p>
        <p className="mt-1.5 font-inter text-[10px] font-medium text-subtle">{project.configuration}</p>
        <div className="mt-2 mb-3 flex items-center justify-between gap-2">
          <p className="font-inter text-[10px] font-medium text-subtle">Possession: {project.possession}</p>
          <p className="rounded-full border border-success px-2 py-0.5 text-[8px] font-medium whitespace-nowrap text-success">
            Increment Score: {project.incrementScore}/10
          </p>
        </div>
        <Link
          // There are no project detail pages in this assignment, so the button opens the contact section.
          href="#contact"
          className={clsx(
            "mt-auto flex h-8 items-center justify-between rounded-sm px-3.5 text-[11px] font-medium text-white transition-colors group-hover:bg-brand hover:bg-brand-dark focus-visible:bg-brand",
            highlight ? "bg-brand" : "bg-[#9C9C9C]",
          )}
          aria-label={`View details of ${project.name}`}
        >
          View Details
          <ArrowRight className="size-3.5" strokeWidth={2.5} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
