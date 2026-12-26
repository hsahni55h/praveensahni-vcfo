import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Info } from "lucide-react";
import { servicesCopy } from "@content/pages";
import { pageSeo } from "@content/seo";
import { findServiceArea, nextServiceArea, serviceAreaHref, serviceAreas } from "@content/services";
import { Container } from "@/components/layout/Container";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceCycle } from "@/components/sections/ServiceCycle";
import { Icon } from "@/components/ui/Icon";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = findServiceArea((await params).slug);
  if (!area) return {};
  const path = serviceAreaHref(area);
  return pageMetadata({ path, ...pageSeo[path] });
}

// Every area is prerendered from content, so this page reads its slug up front. That keeps the
// real 404 status for unknown slugs instead of streaming a shared shell first.
export const instant = false;

export default async function ServiceAreaPage({ params }: Props) {
  const area = findServiceArea((await params).slug);
  if (!area) notFound();
  const next = nextServiceArea(area);

  return (
    <>
      <PageHeader eyebrow={servicesCopy.areaEyebrow} title={area.title} intro={area.tagline}>
        <p className="text-muted mt-6 max-w-3xl text-base leading-relaxed sm:text-lg">
          {area.intro}
        </p>
      </PageHeader>

      <section className="py-20 sm:py-24" aria-labelledby="groups-heading">
        <Container>
          <div className="flex items-center gap-4">
            <span className="bg-accent-soft text-accent flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
              <Icon name={area.icon} className="h-6 w-6" />
            </span>
            <h2 id="groups-heading" className="text-ink text-3xl font-semibold tracking-tight">
              {servicesCopy.groupsTitle}
            </h2>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {area.groups.map((group) => (
              <li
                key={group.id}
                id={group.id}
                className="border-line scroll-mt-28 rounded-2xl border bg-white p-7"
              >
                <h3 className="text-ink text-lg font-semibold">{group.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.points.map((point) => (
                    <li key={point} className="text-muted flex gap-2.5 leading-relaxed">
                      <Check aria-hidden="true" className="text-accent mt-1 h-4 w-4 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          {area.cycle ? (
            <div className="border-line bg-surface mt-10 rounded-2xl border p-7">
              <ServiceCycle cycle={area.cycle} />
            </div>
          ) : null}
          {area.note ? (
            <p className="text-muted mt-6 flex gap-2.5 text-sm">
              <Info aria-hidden="true" className="text-accent mt-0.5 h-4 w-4 shrink-0" />
              {area.note}
            </p>
          ) : null}

          <div className="border-accent bg-surface mt-12 rounded-r-2xl border-l-4 p-7">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase">
              {servicesCopy.clientBenefitLabel}
            </p>
            <p className="text-ink mt-2 text-xl font-semibold">{area.clientBenefit}</p>
          </div>

          <nav
            aria-label="More services"
            className="border-line mt-12 flex flex-col gap-4 border-t pt-8 sm:flex-row sm:items-center sm:justify-between"
          >
            <Link
              href="/services"
              className="text-muted hover:text-ink inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              {servicesCopy.backLabel}
            </Link>
            <Link href={serviceAreaHref(next)} className="group text-right sm:max-w-sm">
              <span className="text-muted block text-xs font-semibold tracking-widest uppercase">
                {servicesCopy.nextLabel}
              </span>
              <span className="text-ink group-hover:text-accent mt-1 inline-flex items-center gap-2 font-semibold">
                {next.title}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </span>
            </Link>
          </nav>
        </Container>
      </section>
      <CallToAction />
    </>
  );
}
