import { yearsOfExperience } from "@content/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/layout/Container";

export function Hero() {
  return (
    <section className="from-surface bg-gradient-to-b to-white">
      <Container className="py-20 sm:py-28">
        <p className="text-accent text-sm font-semibold tracking-wide uppercase">
          Virtual CFO services
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          Senior finance leadership, without the full-time cost.
        </h1>
        <p className="text-muted mt-6 max-w-2xl text-lg sm:text-xl">
          Praveen Sahni is a Chartered Accountant with {yearsOfExperience} years of experience
          running finance in manufacturing and listed companies. He helps growing businesses plan
          with confidence and keep a firm grip on cash.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact">Book an intro call</ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            See what is covered
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
