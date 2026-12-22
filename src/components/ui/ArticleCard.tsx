import { clsx } from "clsx";
import Image from "next/image";

import type { Article } from "@/types";

/** Image-left / text-right card shared by "Market Intelligence" and "Award & Recognition". */
export function ArticleCard({ article, className }: { article: Article; className?: string }) {
  return (
    <article
      className={clsx(
        "flex h-full flex-col gap-4 rounded-md border-[1.6px] border-line-soft bg-white p-3 sm:flex-row sm:gap-6",
        className,
      )}
    >
      <div className="relative aspect-[246/180] w-full shrink-0 overflow-hidden rounded-t-md bg-muted sm:w-[45%]">
        <Image
          src={article.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 246px, (min-width: 640px) 40vw, 90vw"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-1 sm:py-2.5 sm:pr-1">
        <span className="self-start rounded-[3.6px] bg-brand px-3 py-1.5 text-[10px] leading-none font-semibold text-white">
          {article.category}
        </span>
        <h3 className="mt-3 text-[15px] leading-[22px] font-medium text-black">{article.title}</h3>
        <p className="mt-2.5 line-clamp-2 text-[11px] leading-4 font-light text-black">{article.summary}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          {/* Full articles are outside this assignment, so this is a placeholder. */}
          <span aria-disabled="true" title="Coming soon" className="cursor-not-allowed text-[10px] font-medium text-[#111]/50">
            Read more...
          </span>
          {article.source.logo ? (
            <Image
              src={article.source.logo}
              alt={article.source.name}
              width={article.source.logoWidth ?? 40}
              height={12}
              className="h-auto w-auto"
              style={{ width: article.source.logoWidth, maxHeight: 12 }}
            />
          ) : (
            <span className="text-[11px] font-medium text-[#111]">{article.source.name}</span>
          )}
        </div>
      </div>
    </article>
  );
}
