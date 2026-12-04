import { processSteps } from "@content/profile";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Process() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading eyebrow="How it works" title="Simple to start, easy to keep going" />
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <span className="bg-accent-soft text-accent flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="text-muted mt-2 text-sm">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
