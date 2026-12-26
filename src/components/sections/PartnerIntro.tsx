import { homeCopy } from "@content/pages";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** "A strategic partner in your business journey", with the objective as a pull quote. */
export function PartnerIntro() {
  const { partner } = homeCopy;
  return (
    <section className="py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading eyebrow={partner.eyebrow} title={partner.title} />
          <div className="text-muted mt-6 space-y-4 text-lg leading-relaxed">
            {partner.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <figure className="border-accent bg-surface self-center rounded-r-2xl border-l-4 p-7 sm:p-9 lg:col-span-5">
          <figcaption className="text-accent text-sm font-semibold tracking-widest uppercase">
            {partner.objective.label}
          </figcaption>
          <blockquote className="text-ink mt-3 text-xl leading-snug font-semibold sm:text-2xl">
            {partner.objective.text}
          </blockquote>
        </figure>
      </Container>
    </section>
  );
}
