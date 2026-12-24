import { industries } from "@content/profile";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  /** "band": dark band with names only. "detailed": light grid with one line each. */
  variant?: "band" | "detailed";
};

export function Industries({ eyebrow, title, description, variant = "band" }: Props) {
  if (variant === "detailed") {
    return (
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <li key={industry.name} className="border-line rounded-2xl border bg-white p-7">
                <h3 className="text-lg font-semibold">{industry.name}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{industry.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-brand on-dark py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} tone="dark" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((industry, index) => (
            <li
              key={industry.name}
              className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-5"
            >
              <span className="text-accent-bright text-lg font-semibold" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-medium text-white">{industry.name}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
