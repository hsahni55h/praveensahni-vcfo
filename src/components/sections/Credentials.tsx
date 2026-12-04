import { credentials } from "@content/profile";
import { Container } from "@/components/layout/Container";

export function Credentials() {
  return (
    <section aria-label="Experience at a glance" className="border-line border-y bg-white">
      <Container>
        <dl className="divide-line grid divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {credentials.map((item) => (
            <div key={item.label} className="flex flex-col-reverse px-2 py-8 sm:px-8 sm:first:pl-0">
              {/* Label is the term, number is the value; visually the number sits on top. */}
              <dt className="text-muted mt-1 text-sm">{item.label}</dt>
              <dd className="text-brand text-4xl font-semibold tracking-tight">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
