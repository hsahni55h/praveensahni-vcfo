import type { Metadata } from "next";
import { pageSeo } from "@content/seo";
import { featuredFaqs } from "@content/faq";
import { homeCopy } from "@content/pages";
import { processSteps } from "@content/profile";
import { CallToAction } from "@/components/sections/CallToAction";
import { Credentials } from "@/components/sections/Credentials";
import { FaqSection } from "@/components/sections/FaqSection";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { TrackCards } from "@/components/sections/TrackCards";
import { WhyUs } from "@/components/sections/WhyUs";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/",
  description: pageSeo["/"].description,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Credentials />
      <TrackCards />
      <WhyUs />
      <Industries
        eyebrow={homeCopy.industries.eyebrow}
        title={homeCopy.industries.title}
        description={homeCopy.industries.description}
      />
      <Process
        eyebrow={homeCopy.process.eyebrow}
        title={homeCopy.process.title}
        steps={processSteps}
      />
      <FaqSection
        eyebrow={homeCopy.faq.eyebrow}
        title={homeCopy.faq.title}
        items={featuredFaqs}
        more={{ label: homeCopy.faq.moreLabel, href: "/how-we-work#faq" }}
        className="bg-surface py-20 sm:py-24"
      />
      <CallToAction />
    </>
  );
}
