import Link from "next/link";
import { siteConfig } from "@content/site";
import { cn } from "@/lib/cn";

/** Text logo: monogram plus firm name and tagline. Swap for an image once a logo exists. */
export function Logo({
  tone = "light",
  onClick,
}: {
  tone?: "light" | "dark";
  onClick?: () => void;
}) {
  const dark = tone === "dark";
  const initials = siteConfig.name
    .split(/\s+/)
    .filter((word) => /^[A-Z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return (
    <Link href="/" className="flex min-h-11 min-w-0 items-center gap-3" onClick={onClick}>
      <span
        aria-hidden="true"
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-serif text-lg font-semibold",
          dark ? "text-night bg-accent-bright" : "bg-brand text-accent-bright",
        )}
      >
        {initials}
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-serif text-base font-semibold whitespace-nowrap sm:text-lg",
            dark ? "text-white" : "text-brand",
          )}
        >
          {siteConfig.name}
        </span>
        <span className={cn("text-[0.6875rem] sm:text-xs", dark ? "text-white/70" : "text-muted")}>
          {siteConfig.tagline}
        </span>
      </span>
    </Link>
  );
}
