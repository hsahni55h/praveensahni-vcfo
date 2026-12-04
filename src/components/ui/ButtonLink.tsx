import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center rounded-full text-sm font-semibold transition-colors";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "border border-line bg-white text-ink hover:bg-surface",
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
