import { MessageCircle } from "lucide-react";
import { homeCopy } from "@content/pages";
import { siteConfig } from "@content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhotoPlaceholder } from "@/components/ui/Placeholder";
import { Container } from "@/components/layout/Container";

/** A hand-drawn style underline under the name; purely decorative. */
function Flourish() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 24"
      fill="none"
      preserveAspectRatio="none"
      className="text-accent-bright mt-1 h-3 w-[min(100%,20rem)] sm:h-4"
    >
      <path
        d="M4 16C60 6 132 4 196 9c40 3 78 8 120-2"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M40 21c50-6 110-7 170-3"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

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
            <span className="text-brand block font-serif text-[clamp(2.125rem,9.5vw,4.5rem)] leading-[1.05] font-medium tracking-tight italic lg:text-[clamp(3.5rem,5.4vw,4.75rem)]">
              {hero.personName}
            </span>
            <Flourish />
          </p>
          <h1 className="text-ink mt-6 text-[clamp(1.625rem,4.5vw,2.75rem)] leading-tight font-semibold tracking-tight text-balance">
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
          <figure className="relative pb-8">
            <div
              aria-hidden="true"
              className="border-accent-bright/60 absolute inset-0 bottom-8 translate-x-3 translate-y-3 rounded-[2rem] border"
            />
            <PhotoPlaceholder className="relative bg-white" />
            <figcaption className="bg-brand on-dark absolute right-4 bottom-0 left-4 rounded-2xl px-5 py-4 text-white shadow-xl shadow-slate-900/20 sm:right-8 sm:left-8">
              <span className="text-accent-bright block font-serif text-xl italic sm:text-2xl">
                {hero.personName}
              </span>
              <span className="mt-0.5 block text-xs text-white/75 sm:text-sm">
                {hero.signatureNote}
              </span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
