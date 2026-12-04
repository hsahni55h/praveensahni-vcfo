import Link from "next/link";
import { services } from "@content/services";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServicesPreview() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="What a virtual CFO can take off your plate"
          description="Pick one area or take a broader role. The scope is agreed up front and adjusted as the business changes."
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services#${service.slug}`}
                className="border-line hover:border-brand/40 block h-full rounded-2xl border bg-white p-6 transition-colors hover:shadow-sm"
              >
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="text-muted mt-2 text-sm">{service.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
