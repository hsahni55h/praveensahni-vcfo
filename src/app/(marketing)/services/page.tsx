import type { Metadata } from "next";
import Link from "next/link";
import { servicesCopy } from "@content/pages";
import { serviceTracks } from "@content/services";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceTrackSection } from "@/components/sections/ServiceTrackSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Virtual CFO services (planning, MIS, cash flow, costing, funding, controls) and CA services (income tax, GST, audit, ROC compliance, bookkeeping, certifications).",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow={servicesCopy.eyebrow}
        title={servicesCopy.title}
        intro={servicesCopy.intro}
      >
        <nav aria-label="Service tracks" className="mt-8 flex flex-wrap gap-3">
          {serviceTracks.map((track) => (
            <Link
              key={track.id}
              href={`#${track.id}`}
              className="border-line text-ink hover:border-accent hover:text-accent inline-flex min-h-11 items-center rounded-full border bg-white px-5 text-sm font-semibold"
            >
              {track.title}
            </Link>
          ))}
        </nav>
      </PageHeader>
      {serviceTracks.map((track, index) => (
        <ServiceTrackSection key={track.id} track={track} tone={index % 2 ? "tinted" : "light"} />
      ))}
      <CallToAction />
    </>
  );
}
