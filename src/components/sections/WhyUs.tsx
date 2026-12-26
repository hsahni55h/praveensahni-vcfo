import { Briefcase, Cpu, Layers, Lightbulb, RefreshCw, Search } from "lucide-react";
import { whyUs } from "@content/approach";
import { homeCopy } from "@content/pages";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// One icon per point, in the same order as `whyUs`.
const icons = [Briefcase, Search, Lightbulb, RefreshCw, Layers, Cpu];

export function WhyUs() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={homeCopy.whyUs.eyebrow} title={homeCopy.whyUs.title} />
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((point, index) => {
            const PointIcon = icons[index % icons.length];
            return (
              <li key={point.title} className="border-line rounded-2xl border bg-white p-7">
                <span className="bg-accent-soft text-accent flex h-12 w-12 items-center justify-center rounded-xl">
                  <PointIcon aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{point.title}</h3>
                <p className="text-muted mt-2 leading-relaxed">{point.text}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
