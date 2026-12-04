import { industries } from "@content/profile";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Industries() {
  return (
    <section className="bg-surface py-20">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Built on years inside manufacturing businesses"
          description="Finance looks different on a shop floor than in a spreadsheet. These are the industries Praveen has worked in."
        />
        <ul className="mt-10 flex flex-wrap gap-3">
          {industries.map((industry) => (
            <li
              key={industry}
              className="border-line text-ink rounded-full border bg-white px-5 py-2 text-sm font-medium"
            >
              {industry}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
