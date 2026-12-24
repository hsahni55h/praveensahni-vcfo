import { ctaCopy } from "@content/pages";
import { siteConfig } from "@content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoPlaceholder } from "@/components/ui/Placeholder";
import { Container } from "@/components/layout/Container";

/** Full-width dark band that closes most pages. */
export function CallToAction() {
  return (
    <section className="bg-night on-dark ledger">
      <Container className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
            {ctaCopy.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/75">{ctaCopy.text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={siteConfig.cta.href}>{siteConfig.cta.label}</ButtonLink>
            <ButtonLink href="/how-we-work" variant="onDark">
              How we work
            </ButtonLink>
          </div>
        </div>
        <div className="mx-auto hidden w-full max-w-xs lg:col-span-4 lg:block">
          <PhotoPlaceholder tone="dark" />
        </div>
      </Container>
    </section>
  );
}
