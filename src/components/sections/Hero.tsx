import { MessageCircle } from "lucide-react";
import { homeCopy } from "@content/pages";
import { siteConfig } from "@content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoPlaceholder } from "@/components/ui/Placeholder";
import { Container } from "@/components/layout/Container";

export function Hero() {
  const { whatsapp } = siteConfig.contact;
  const { hero } = homeCopy;
  return (
    <section className="from-surface to-paper relative overflow-hidden bg-gradient-to-b">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:py-24">
        <div className="min-w-0 lg:col-span-7">
          <p className="text-accent text-xs font-semibold tracking-widest uppercase sm:text-sm">
            {siteConfig.name}
            <span className="text-muted"> · {siteConfig.tagline}</span>
          </p>
          <p className="mt-6">
            <span className="text-brand block text-[clamp(2.25rem,9vw,4.25rem)] leading-[1.05] font-bold tracking-tight">
              {hero.personName}
            </span>
            <span className="text-muted mt-3 block text-sm font-medium sm:text-base">
              {hero.roleNote}
            </span>
          </p>
          <h1 className="text-ink mt-8 text-[clamp(1.5rem,4vw,2.5rem)] leading-tight font-semibold tracking-tight text-balance">
            {hero.headline}
          </h1>
          <p className="text-muted mt-5 max-w-2xl text-base sm:text-lg lg:text-xl">{hero.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={siteConfig.cta.href}>{siteConfig.cta.label}</ButtonLink>
            <ButtonLink
              href={whatsapp ? `https://wa.me/${whatsapp}` : "/contact#channels"}
              variant="secondary"
            >
              <MessageCircle aria-hidden="true" className="text-whatsapp h-4 w-4" />
              {hero.whatsappLabel}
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
