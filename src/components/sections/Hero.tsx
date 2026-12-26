import { homeCopy } from "@content/pages";
import { siteConfig } from "@content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoPlaceholder } from "@/components/ui/Placeholder";
import { Container } from "@/components/layout/Container";

export function Hero() {
  const { hero } = homeCopy;
  return (
    <section className="from-surface to-paper relative overflow-hidden bg-gradient-to-b">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:py-24">
        <div className="min-w-0 lg:col-span-7">
          <p className="text-sm font-medium sm:text-base">
            <span className="text-brand font-semibold">{hero.personName}</span>
            <span className="text-muted"> · {hero.personNote}</span>
          </p>
          <h1 className="text-brand mt-5 text-[clamp(2.25rem,7vw,4rem)] leading-[1.05] font-bold tracking-tight text-balance">
            {hero.headline}
          </h1>
          <p className="text-ink mt-6 max-w-2xl text-lg font-medium sm:text-xl">
            {hero.subheadline}
          </p>
          <p className="text-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
            {hero.text}
          </p>
          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Focus areas">
            {hero.tags.map((tag) => (
              <li
                key={tag}
                className="border-line text-ink rounded-full border bg-white px-3.5 py-1.5 text-sm font-medium"
              >
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={siteConfig.cta.href}>{siteConfig.cta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
        <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-none">
          <PhotoPlaceholder className="bg-white" />
        </div>
      </Container>
    </section>
  );
}
