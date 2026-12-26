import { homeCopy } from "@content/pages";
import { findServiceArea, serviceAreaHref } from "@content/services";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCycle } from "./ServiceCycle";

/** Dark band: automation, data analytics and AI for management. */
export function ModernCfo() {
  const { modernCfo } = homeCopy;
  const area = findServiceArea(modernCfo.link.slug);
  return (
    <section className="bg-night on-dark text-white">
      <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <SectionHeading eyebrow={modernCfo.eyebrow} title={modernCfo.title} tone="dark" />
          <p className="mt-6 text-lg leading-relaxed text-white/80">{modernCfo.text}</p>
          <p className="mt-4 text-sm text-white/65">{modernCfo.smallPrint}</p>
          {area ? (
            <div className="mt-8">
              <ButtonLink href={serviceAreaHref(area)} variant="onDark">
                {modernCfo.link.label}
              </ButtonLink>
            </div>
          ) : null}
        </div>
        {area?.cycle ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-7 lg:col-span-5">
            <ServiceCycle cycle={area.cycle} tone="dark" />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
