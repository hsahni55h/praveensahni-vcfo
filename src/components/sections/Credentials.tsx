import { credentials } from "@content/profile";
import { Container } from "@/components/layout/Container";
import { CountUp } from "@/components/motion/CountUp";

/** Trust strip: a dark band of headline facts. */
export function Credentials() {
  return (
    <section aria-label="Experience at a glance" className="bg-night on-dark ledger">
      <Container>
        <dl className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
          {credentials.map((item) => (
            <div
              key={item.label}
              className="flex flex-col-reverse px-2 py-8 sm:py-10 lg:px-8 lg:first:pl-0"
            >
              {/* Label is the term, number is the value; visually the number sits on top. */}
              <dt className="mt-1 text-sm text-white/70">{item.label}</dt>
              <dd className="text-accent-bright font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
                <CountUp value={item.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
