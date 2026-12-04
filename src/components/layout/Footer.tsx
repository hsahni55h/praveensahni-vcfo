import Link from "next/link";
import { siteConfig } from "@content/site";
import { Container } from "./Container";

// Reading the clock must happen inside a cache boundary (Next.js cacheComponents).
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="border-line bg-surface border-t">
      <Container className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-brand text-base font-semibold">{siteConfig.name}</p>
          <p className="text-muted mt-2 max-w-xs text-sm">{siteConfig.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold">Pages</p>
          <ul className="mt-3 space-y-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted hover:text-ink text-sm">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold">Get in touch</p>
          <p className="text-muted mt-3 text-sm">
            <Link href="/contact" className="hover:text-ink underline underline-offset-4">
              Contact and booking
            </Link>
          </p>
        </div>
      </Container>
      <div className="border-line border-t">
        <Container className="text-muted py-5 text-xs">
          © <CurrentYear /> {siteConfig.name}. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
