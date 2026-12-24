import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { aboutCopy } from "@content/pages";
import {
  aboutParagraphs,
  personalQuote,
  qualifications,
  selectedResults,
  values,
  yearsOfExperience,
} from "@content/profile";
import { CallToAction } from "@/components/sections/CallToAction";
import { Container } from "@/components/layout/Container";
import { Credentials } from "@/components/sections/Credentials";
import { Industries } from "@/components/sections/Industries";
import { Timeline } from "@/components/sections/Timeline";
import { PhotoPlaceholder, PlaceholderBadge } from "@/components/ui/Placeholder";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description: `Praveen Sahni is a Chartered Accountant and serving CFO with ${yearsOfExperience} years in finance, 20 of them in listed manufacturing companies.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="from-surface to-paper bg-gradient-to-b">
        <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow={aboutCopy.eyebrow}
              title={aboutCopy.title}
              description={aboutCopy.intro}
            />
            <figure className="border-accent mt-10 max-w-xl border-l-4 pl-6">
              <Quote aria-hidden="true" className="text-accent h-7 w-7" />
              <blockquote
                className={personalQuote ? "text-ink mt-3 text-xl" : "text-muted mt-3 text-lg"}
              >
                {personalQuote ?? aboutCopy.quotePlaceholder}
              </blockquote>
              {personalQuote ? null : <PlaceholderBadge className="mt-4" />}
            </figure>
          </div>
          <div className="mx-auto w-full max-w-sm lg:col-span-5">
            <PhotoPlaceholder />
          </div>
        </Container>
      </section>

      <Credentials />

      <section className="py-20 sm:py-24">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading title={aboutCopy.storyTitle} />
            <div className="text-ink/90 mt-6 space-y-5 text-lg leading-relaxed">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <PlaceholderBadge className="mt-6">Draft copy</PlaceholderBadge>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={aboutCopy.timeline.eyebrow} title={aboutCopy.timeline.title} />
            <div className="mt-8">
              <Timeline />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow={aboutCopy.results.eyebrow} title={aboutCopy.results.title} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {selectedResults.map((result) => (
              <li key={result.figure} className="border-line rounded-2xl border bg-white p-7">
                <p className="text-brand text-3xl font-bold tracking-tight">{result.figure}</p>
                <p className="text-muted mt-2 text-sm leading-relaxed">{result.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow={aboutCopy.qualifications.eyebrow}
            title={aboutCopy.qualifications.title}
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {qualifications.map((item) => (
              <li key={item.title} className="border-line rounded-2xl border bg-white p-7">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-muted mt-2 text-sm">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Industries
        variant="detailed"
        eyebrow={aboutCopy.industries.eyebrow}
        title={aboutCopy.industries.title}
      />

      <section className="bg-surface py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow={aboutCopy.values.eyebrow} title={aboutCopy.values.title} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <li key={value.title} className="border-line rounded-2xl border bg-white p-7">
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{value.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
