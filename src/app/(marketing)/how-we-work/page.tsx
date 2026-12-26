import type { Metadata } from "next";
import { pageSeo } from "@content/seo";
import { pageMetadata } from "@/lib/metadata";
import { Check } from "lucide-react";
import { approachSteps } from "@content/approach";
import { afterYouGetInTouch, engagementModels, feesNote } from "@content/engagement";
import { faqs } from "@content/faq";
import { howWeWorkCopy } from "@content/pages";
import { Container } from "@/components/layout/Container";
import { CallToAction } from "@/components/sections/CallToAction";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { Process } from "@/components/sections/Process";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = pageMetadata({
  path: "/how-we-work",
  ...pageSeo["/how-we-work"],
});

export default function HowWeWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow={howWeWorkCopy.eyebrow}
        title={howWeWorkCopy.title}
        intro={howWeWorkCopy.intro}
      />

      <Process
        eyebrow={howWeWorkCopy.approach.eyebrow}
        title={howWeWorkCopy.approach.title}
        steps={approachSteps}
      />

      <section className="bg-surface py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={howWeWorkCopy.models.eyebrow}
            title={howWeWorkCopy.models.title}
          />
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {engagementModels.map((model, index) => (
              <li
                key={model.title}
                className={
                  index === 0
                    ? "card-lift bg-brand on-dark flex flex-col rounded-2xl p-7 text-white sm:p-8"
                    : "card-lift border-line hover:border-accent/40 flex flex-col rounded-2xl border bg-white p-7 sm:p-8"
                }
              >
                <p
                  className={`text-xs font-semibold tracking-widest uppercase ${index === 0 ? "text-accent-bright" : "text-accent"}`}
                >
                  {model.bestFor}
                </p>
                <h3 className="mt-3 text-2xl font-semibold">{model.title}</h3>
                <p
                  className={`mt-3 leading-relaxed ${index === 0 ? "text-white/80" : "text-muted"}`}
                >
                  {model.text}
                </p>
                <ul className="mt-6 space-y-2">
                  {model.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm">
                      <Check
                        aria-hidden="true"
                        className={`mt-0.5 h-4 w-4 shrink-0 ${index === 0 ? "text-accent-bright" : "text-accent"}`}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="bg-accent-soft text-accent-dark mt-10 rounded-2xl px-6 py-5 text-center font-medium">
            {feesNote}
          </p>
        </Container>
      </section>

      <Process
        eyebrow={howWeWorkCopy.steps.eyebrow}
        title={howWeWorkCopy.steps.title}
        steps={afterYouGetInTouch}
      />

      <FaqSection
        id="faq"
        eyebrow={howWeWorkCopy.faq.eyebrow}
        title={howWeWorkCopy.faq.title}
        items={faqs}
        className="bg-surface py-20 sm:py-24"
      />

      <CallToAction />
    </>
  );
}
