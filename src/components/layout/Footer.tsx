import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { placeholders } from "@content/pages";
import { siteConfig } from "@content/site";
import { Container } from "./Container";
import { Logo } from "./Logo";

// Reading the clock must happen inside a cache boundary (Next.js cacheComponents).
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

function FooterColumn({
  title,
  links,
  external = false,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
  external?: boolean;
}) {
  return (
    <div>
      <h2 className="font-sans text-sm font-semibold tracking-widest text-white uppercase">
        {title}
      </h2>
      <ul className="mt-3 lg:mt-4 lg:space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            {external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center text-sm text-white/70 hover:text-white lg:min-h-0"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link
                href={link.href}
                className="inline-flex min-h-11 min-w-11 items-center text-sm text-white/70 hover:text-white lg:min-h-0"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { email, whatsapp, location } = siteConfig.contact;
  const contactRows = [
    {
      icon: Mail,
      label: "Email",
      value: email,
      href: email ? `mailto:${email}` : undefined,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: whatsapp ? `+${whatsapp}` : undefined,
      href: whatsapp ? `https://wa.me/${whatsapp}` : undefined,
    },
    { icon: MapPin, label: "Location", value: location, href: undefined },
  ];

  return (
    <footer className="bg-night on-dark ledger pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-white md:pb-0">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="dark" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            {siteConfig.description}
          </p>
          <ul className="mt-6 space-y-3">
            {contactRows.map(({ icon: RowIcon, label, value, href }) => (
              <li key={label} className="flex items-center gap-3 text-sm">
                <RowIcon aria-hidden="true" className="text-accent-bright h-4 w-4 shrink-0" />
                <span className="sr-only">{label}: </span>
                {value && href ? (
                  <a href={href} className="text-white/80 hover:text-white">
                    {value}
                  </a>
                ) : value ? (
                  <span className="text-white/80">{value}</span>
                ) : (
                  <span className="text-white/50 italic">
                    {label} · {placeholders.details.toLowerCase()}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <FooterColumn title="Services" links={siteConfig.footer.services} />
        </div>
        <div className="lg:col-span-2">
          <FooterColumn title="The firm" links={siteConfig.footer.firm} />
        </div>
        <div className="lg:col-span-4">
          <FooterColumn title="Useful links" links={siteConfig.footer.usefulLinks} external />
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name} All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5">
              {siteConfig.footer.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 min-w-11 items-center hover:text-white lg:min-h-0"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
