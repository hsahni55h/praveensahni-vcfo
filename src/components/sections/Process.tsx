import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

// Full class names, so Tailwind can see them.
const columns: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "md:grid-cols-3 lg:grid-cols-5",
};

type Props = {
  eyebrow: string;
  title: string;
  steps: readonly { title: string; text: string }[];
  className?: string;
};

/** Numbered steps, used for "How we work" on the home page and the How we work page. */
export function Process({ eyebrow, title, steps, className }: Props) {
  return (
    <section className={className ?? "py-20 sm:py-24"}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <ol
          className={cn(
            "mt-10 grid gap-8 md:grid-cols-2",
            columns[steps.length] ?? "lg:grid-cols-4",
          )}
        >
          {steps.map((step, index) => (
            <li key={step.title} className="border-line border-t pt-6">
              <span
                className="text-accent text-sm font-semibold tracking-widest"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className="text-muted mt-2 leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
