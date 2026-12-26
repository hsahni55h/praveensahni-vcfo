import { Check } from "lucide-react";
import { managementGains } from "@content/approach";
import { homeCopy } from "@content/pages";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** "What management gains": six outcomes. */
export function Gains() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={homeCopy.gains.eyebrow} title={homeCopy.gains.title} />
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {managementGains.map((gain) => (
            <li key={gain.title} className="flex gap-4">
              <span className="bg-accent-soft text-accent flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                <Check aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-ink font-semibold">{gain.title}</h3>
                <p className="text-muted mt-1 leading-relaxed">{gain.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
