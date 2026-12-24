import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "onDark" | "whatsapp";
type Size = "md" | "sm";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors";

const variants: Record<Variant, string> = {
  // Navy on light backgrounds, gold inside dark bands (any ancestor with .on-dark).
  primary:
    "bg-brand text-white hover:bg-brand-dark in-[.on-dark]:bg-accent-bright in-[.on-dark]:text-night in-[.on-dark]:hover:bg-accent-bright-hover",
  secondary: "border border-line bg-white text-ink hover:bg-surface",
  onDark: "border border-accent-bright/50 text-white hover:bg-white/10",
  whatsapp: "bg-whatsapp text-white hover:brightness-95",
};

// Sizes live here rather than in className: cn() only joins classes, so a
// conflicting padding passed in className would not reliably override these.
const sizes: Record<Size, string> = {
  md: "px-6 py-3",
  sm: "px-5 py-2",
};

type Props = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

export function ButtonLink({ href, variant = "primary", size = "md", className, children }: Props) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (isExternal(href)) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
