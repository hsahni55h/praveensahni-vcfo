import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/layout/Container";

export function CallToAction() {
  return (
    <section className="pb-20">
      <Container>
        <div className="bg-brand rounded-3xl px-8 py-14 text-center text-white sm:px-16">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Let us talk about your numbers
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
            A short, no-obligation call is the best way to see whether a virtual CFO makes sense for
            your business.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" variant="secondary">
              Book an intro call
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
