import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { homeCopy } from "@content/pages";
import { featuredServiceCount, serviceTracks } from "@content/services";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/** The two practice tracks side by side. Virtual CFO leads visually. */
export function TrackCards() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={homeCopy.tracks.eyebrow}
          title={homeCopy.tracks.title}
          description={homeCopy.tracks.description}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {serviceTracks.map((track, index) => {
            const lead = index === 0;
            return (
              <article
                key={track.id}
                className={cn(
                  "card-lift flex flex-col rounded-3xl p-7 sm:p-10",
                  lead
                    ? "bg-brand on-dark ledger text-white"
                    : "border-line hover:border-accent/40 border bg-white",
                )}
              >
                <p
                  className={cn(
                    "text-sm font-semibold tracking-widest uppercase",
                    lead ? "text-accent-bright" : "text-accent",
                  )}
                >
                  {track.eyebrow}
                </p>
                <h3 className="mt-3 font-serif text-3xl font-semibold">{track.title}</h3>
                <p className={cn("mt-3 text-lg", lead ? "text-white/80" : "text-muted")}>
                  {track.summary}
                </p>
                <ul className="mt-8 space-y-3">
                  {track.services.slice(0, featuredServiceCount).map((service) => (
                    <li key={service.slug} className="flex gap-3">
                      <Check
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 h-5 w-5 shrink-0",
                          lead ? "text-accent-bright" : "text-accent",
                        )}
                      />
                      <span className={lead ? "text-white" : "text-ink"}>{service.title}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services#${track.id}`}
                  className={cn(
                    "mt-8 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold",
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
