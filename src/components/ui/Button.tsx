import { clsx } from "clsx";
import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "white";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "bg-black/50 text-white hover:bg-black/70",
  white: "bg-white text-slate hover:bg-white/90",
};

const sizes: Record<Size, string> = {
  sm: "h-8 gap-1.5 rounded px-3 text-xs",
  md: "h-11 gap-2.5 rounded px-5 text-xs sm:h-[50px] sm:px-7",
  lg: "h-12 gap-3 rounded-lg px-5 text-base sm:h-14 sm:text-lg",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return clsx(
    "inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition-colors duration-200",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

/** Links styled as buttons. Most CTAs on the page are navigation, so they render as <a>, not <button>. */
export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses({ variant, size, className })} {...props} />;
}
