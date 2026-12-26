import type { Metadata } from "next";
import { servicesCopy } from "@content/pages";
import { pageSeo } from "@content/seo";
import { Container } from "@/components/layout/Container";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServiceAreaCards } from "@/components/sections/ServiceAreaCards";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ path: "/services", ...pageSeo["/services"] });

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow={servicesCopy.eyebrow}
        title={servicesCopy.title}
        intro={servicesCopy.intro}
      />
      <section className="py-20 sm:py-24">
        <Container>
          <ServiceAreaCards linkLabel={servicesCopy.linkLabel} showKeyPoints headingLevel="h2" />
          <p className="text-ink mx-auto mt-14 max-w-3xl text-center text-lg font-medium text-balance sm:text-xl">
            {servicesCopy.closing}
          </p>
        </Container>
      </section>
      <CallToAction />
    </>
  );
}
