import { UserRound } from "lucide-react";
import { placeholders } from "@content/pages";
import { cn } from "@/lib/cn";

/** A clearly marked stand-in for a photo that has not been provided yet. */
export function PhotoPlaceholder({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={placeholders.photo}
      className={cn(
        "flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed",
        dark ? "border-white/25 bg-white/5 text-white/60" : "border-brand/20 bg-surface text-muted",
        className,
      )}
    >
      <UserRound aria-hidden="true" className="h-14 w-14" strokeWidth={1.25} />
      <span className="text-sm font-medium">{placeholders.photo}</span>
    </div>
  );
}

/** A small badge marking text that is still a placeholder or draft. */
export function PlaceholderBadge({
  children = placeholders.details,
  className,
}: {
  children?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed border-amber-400 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800",
        className,
      )}
    >
      {children}
    </span>
  );
}
