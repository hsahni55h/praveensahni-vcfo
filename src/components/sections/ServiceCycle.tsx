import { ArrowRight } from "lucide-react";
import type { ServiceCycle as Cycle } from "@content/services";
import { cn } from "@/lib/cn";

/** Steps in a loop (Capture → Automate → …) shown as connected chips. */
export function ServiceCycle({ cycle, tone = "light" }: { cycle: Cycle; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div>
      <p
        className={cn(
          "text-sm font-semibold tracking-widest uppercase",
          dark ? "text-accent-bright" : "text-accent",
        )}
      >
        {cycle.title}
      </p>
      <ol className="mt-4 flex flex-wrap items-center gap-2">
        {cycle.steps.map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold",
                dark ? "bg-white/10 text-white" : "border-line text-ink border bg-white",
              )}
            >
              <span className="sr-only">Step {index + 1}: </span>
              {step}
            </span>
            {index < cycle.steps.length - 1 ? (
              <ArrowRight
                aria-hidden="true"
                className={cn("h-4 w-4", dark ? "text-accent-bright" : "text-accent")}
              />
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
