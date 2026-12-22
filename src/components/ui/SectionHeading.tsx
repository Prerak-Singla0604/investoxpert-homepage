import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** id of the heading, used by the parent <section aria-labelledby>. */
  id: string;
  className?: string;
}

/** The red eyebrow, title and grey description that open several sections. */
export function SectionHeading({ eyebrow, title, description, id, className }: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="text-sm font-medium uppercase tracking-wide text-brand sm:text-base">{eyebrow}</p>
      <h2 id={id} className="mt-1.5 text-xl leading-snug font-medium text-balance text-ink sm:text-2xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-black/50 sm:text-sm">{description}</p>
      ) : null}
    </div>
  );
}
