import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { homeCopy } from "@content/pages";
import { serviceTracks } from "@content/services";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/** The practice's service groups side by side. Virtual CFO leads visually. */
export function TrackCards() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={homeCopy.tracks.eyebrow}
          title={homeCopy.tracks.title}
          description={homeCopy.tracks.description}
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {serviceTracks.map((track, index) => {
            const lead = index === 0;
            return (
              <article
                key={track.id}
                className={cn(
                  "card-lift flex flex-col rounded-2xl p-7 sm:p-10",
                  lead
                    ? "bg-brand on-dark text-white"
                    : "border-line hover:border-accent/40 border bg-white",
                )}
              >
                <p
                  className={cn(
                    "text-xs font-semibold tracking-widest uppercase",
                    lead ? "text-accent-bright" : "text-accent",
                  )}
                >
                  {track.eyebrow}
                </p>
                <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{track.title}</h3>
                <p className={cn("mt-3", lead ? "text-white/80" : "text-muted")}>{track.summary}</p>
                <ul className="mt-6 space-y-3">
                  {track.categories.map((category) => (
                    <li key={category.id} className="flex gap-3">
                      <Check
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 h-5 w-5 shrink-0",
                          lead ? "text-accent-bright" : "text-accent",
                        )}
                      />
                      <Link
                        href={`/services#${category.id}`}
                        className={cn(
                          "underline-offset-4 hover:underline",
                          lead ? "text-white" : "text-ink",
                        )}
                      >
                        {category.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services#${track.id}`}
                  className={cn(
                    "mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-6 text-sm font-semibold",
                    lead ? "text-accent-bright hover:text-white" : "text-accent hover:text-ink",
                  )}
                >
                  {homeCopy.tracks.linkLabel} {track.title}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
