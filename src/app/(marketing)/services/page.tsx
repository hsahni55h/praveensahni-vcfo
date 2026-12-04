import type { Metadata } from "next";
import { services } from "@content/services";
import { CallToAction } from "@/components/sections/CallToAction";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Financial planning, reporting, cash flow, costing, funding and controls for growing businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="from-surface bg-gradient-to-b to-white">
        <Container className="py-16 sm:py-20">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Services
          </h1>
          <p className="text-muted mt-5 max-w-2xl text-lg">
            Take one service or a broader CFO role. The scope is agreed up front, and reviewed as
            your business grows.
          </p>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <ul className="divide-line divide-y">
            {services.map((service) => (
              <li
                key={service.slug}
                id={service.slug}
                className="grid scroll-mt-24 gap-6 py-10 md:grid-cols-3"
              >
                <div className="md:col-span-1">
                  <h2 className="text-xl font-semibold">{service.title}</h2>
                </div>
                <div className="md:col-span-2">
                  <p className="text-lg">{service.summary}</p>
                  <ul className="text-muted mt-4 space-y-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="bg-accent mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
