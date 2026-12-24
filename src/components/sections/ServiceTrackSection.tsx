import Link from "next/link";
import { Check } from "lucide-react";
import type { ServiceTrack } from "@content/services";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { PlaceholderBadge } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/**
 * One practice track: its categories as subheadings, each with compact service cards.
 * The track, every category and every service have their own anchor.
 */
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

        <nav aria-label={`${track.title} categories`} className="mt-8 flex flex-wrap gap-2">
          {track.categories.map((category) => (
            <Link
              key={category.id}
              href={`#${category.id}`}
              className="border-line text-ink hover:border-accent hover:text-accent inline-flex min-h-11 items-center rounded-full border bg-white px-4 text-sm font-medium"
            >
              {category.title}
            </Link>
          ))}
        </nav>

        <div className="mt-12 space-y-14">
          {track.categories.map((category) => (
            <div
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-title`}
              role="group"
            >
              <div className="border-line border-b pb-4">
                <h3 id={`${category.id}-title`} className="text-xl font-semibold sm:text-2xl">
                  {category.title}
                </h3>
                <p className="text-muted mt-1">{category.summary}</p>
              </div>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {category.services.map((service) => (
                  <li
                    key={service.slug}
                    id={service.slug}
                    className="card-lift border-line hover:border-accent/40 flex flex-col rounded-2xl border bg-white p-6"
                  >
                    <span className="bg-accent-soft text-accent flex h-10 w-10 items-center justify-center rounded-xl">
                      <Icon name={service.icon} className="h-5 w-5" />
                    </span>
                    <h4 className="mt-4 text-base font-semibold">{service.title}</h4>
                    <p className="text-muted mt-1.5 text-sm leading-relaxed">{service.summary}</p>
                    <ul className="border-line mt-4 space-y-1.5 border-t pt-4">
                      {service.points.map((point) => (
                        <li key={point} className="text-ink flex gap-2 text-sm">
                          <Check
                            aria-hidden="true"
                            className="text-accent mt-0.5 h-4 w-4 shrink-0"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
