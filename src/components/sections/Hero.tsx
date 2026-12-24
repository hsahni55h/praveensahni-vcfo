import { MessageCircle } from "lucide-react";
import { homeCopy } from "@content/pages";
import { siteConfig } from "@content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoPlaceholder } from "@/components/ui/Placeholder";
import { Container } from "@/components/layout/Container";

export function Hero() {
  const { whatsapp } = siteConfig.contact;
  return (
    <section className="from-surface relative overflow-hidden bg-gradient-to-b to-white">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase">
            {siteConfig.name}
            <span className="text-muted"> · {siteConfig.tagline}</span>
          </p>
          <h1 className="text-ink mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {homeCopy.hero.headline}
          </h1>
          <p className="text-muted mt-6 max-w-2xl text-lg sm:text-xl">{homeCopy.hero.intro}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={siteConfig.cta.href}>{siteConfig.cta.label}</ButtonLink>
            <ButtonLink
              href={whatsapp ? `https://wa.me/${whatsapp}` : "/contact#channels"}
              variant="secondary"
            >
              <MessageCircle aria-hidden="true" className="text-whatsapp h-4 w-4" />
              {homeCopy.hero.whatsappLabel}
            </ButtonLink>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
          <div className="relative">
            <div
              aria-hidden="true"
              className="bg-accent-soft absolute -inset-4 -z-0 rotate-3 rounded-[2rem]"
            />
            <PhotoPlaceholder className="relative bg-white" />
          </div>
        </div>
      </Container>
    </section>
  );
}
