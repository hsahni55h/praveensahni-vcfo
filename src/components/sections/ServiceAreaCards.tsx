import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { serviceAreaHref, serviceAreas } from "@content/services";
import { Icon } from "@/components/ui/Icon";

type Props = {
  linkLabel: string;
  /** Show the key points under each card; the home page keeps cards short. */
  showKeyPoints?: boolean;
  headingLevel?: "h2" | "h3";
};

/** One card per service area, each linking to its page. */
export function ServiceAreaCards({ linkLabel, showKeyPoints = false, headingLevel = "h3" }: Props) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {serviceAreas.map((area) => (
        <li key={area.slug}>
          <article className="card-lift border-line hover:border-accent/40 relative flex h-full flex-col rounded-2xl border bg-white p-7">
            <span className="bg-accent-soft text-accent flex h-12 w-12 items-center justify-center rounded-xl">
              <Icon name={area.icon} className="h-6 w-6" />
            </span>
            <Heading className="text-ink mt-5 text-xl font-semibold">
              <Link href={serviceAreaHref(area)} className="after:absolute after:inset-0">
                {area.title}
              </Link>
            </Heading>
            <p className="text-muted mt-2 leading-relaxed">{area.summary}</p>
            {showKeyPoints ? (
              <ul className="mt-5 space-y-2">
                {area.keyPoints.map((point) => (
                  <li key={point} className="text-ink flex gap-2.5 text-sm">
                    <Check aria-hidden="true" className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            ) : null}
            <span
              aria-hidden="true"
              className="text-accent mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold"
            >
              {linkLabel}
              <ArrowRight className="h-4 w-4" />
            </span>
          </article>
        </li>
      ))}
    </ul>
  );
}
