import { Check } from "lucide-react";
import type { ServiceTrack } from "@content/services";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/** One practice track as an icon card grid. The section id is the anchor used in navigation. */
export function ServiceTrackSection({
  track,
  tone = "light",
}: {
  track: ServiceTrack;
  tone?: "light" | "tinted";
}) {
  return (
    <section
      id={track.id}
      aria-labelledby={`${track.id}-title`}
      className={cn("py-20 sm:py-24", tone === "tinted" && "bg-surface")}
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            headingId={`${track.id}-title`}
            eyebrow={track.eyebrow}
            title={track.title}
            description={track.summary}
          />
          <PlaceholderBadge className="self-start sm:self-auto">Draft copy</PlaceholderBadge>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {track.services.map((service) => (
            <li
              key={service.slug}
              id={service.slug}
              className="border-line hover:border-accent/40 flex flex-col rounded-2xl border bg-white p-7 transition-colors hover:shadow-lg hover:shadow-slate-900/5"
            >
              <span className="bg-accent-soft text-accent flex h-12 w-12 items-center justify-center rounded-xl">
                <Icon name={service.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
              <p className="text-muted mt-2 text-sm leading-relaxed">{service.summary}</p>
              <ul className="border-line mt-5 space-y-2 border-t pt-5">
                {service.points.map((point) => (
                  <li key={point} className="text-ink flex gap-2.5 text-sm">
                    <Check aria-hidden="true" className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
