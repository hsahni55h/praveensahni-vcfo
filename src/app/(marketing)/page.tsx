import type { Metadata } from "next";
import { approachSteps } from "@content/approach";
import { homeCopy } from "@content/pages";
import { pageSeo } from "@content/seo";
import { Container } from "@/components/layout/Container";
import { CallToAction } from "@/components/sections/CallToAction";
import { Credentials } from "@/components/sections/Credentials";
import { Gains } from "@/components/sections/Gains";
import { Hero } from "@/components/sections/Hero";
import { ModernCfo } from "@/components/sections/ModernCfo";
import { PartnerIntro } from "@/components/sections/PartnerIntro";
import { Process } from "@/components/sections/Process";
import { SampleDashboard } from "@/components/sections/SampleDashboard";
import { ServiceAreaCards } from "@/components/sections/ServiceAreaCards";
import { WhyUs } from "@/components/sections/WhyUs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/",
  description: pageSeo["/"].description,
});

export default function HomePage() {
  const { services, approach } = homeCopy;
  return (
    <>
      <Hero />
      <Credentials />
      <PartnerIntro />
      <section className="bg-surface py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow={services.eyebrow} title={services.title} />
          <div className="mt-10">
            <ServiceAreaCards linkLabel={services.linkLabel} />
          </div>
          <div className="mt-10">
            <ButtonLink href="/services" variant="secondary">
              {services.allLabel}
            </ButtonLink>
          </div>
        </Container>
      </section>
      <Gains />
      <ModernCfo />
      <SampleDashboard />
      <Process
        eyebrow={approach.eyebrow}
        title={approach.title}
        steps={approachSteps}
        className="bg-surface py-20 sm:py-24"
      />
      <WhyUs />
      <CallToAction />
    </>
  );
}
