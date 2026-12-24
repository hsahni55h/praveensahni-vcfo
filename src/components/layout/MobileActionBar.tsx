import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@content/site";

const channelsHref = "/contact#channels";

/**
 * Slim bar fixed to the bottom of the screen on phones: call, WhatsApp, book.
 * Until a phone number or WhatsApp number is configured, both point at the contact options.
 */
export function MobileActionBar() {
  const { phone, whatsapp } = siteConfig.contact;
  const item =
    "flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-2 text-xs font-medium text-ink hover:bg-surface";
  return (
    <nav
      aria-label="Quick actions"
      className="border-line bg-paper/95 fixed inset-x-0 bottom-0 z-40 border-t pr-[env(safe-area-inset-right)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-[1fr_1fr_1.6fr] items-center gap-2 px-3 py-2">
        <li>
          {phone ? (
            <a href={`tel:${phone.replace(/\s+/g, "")}`} className={item}>
              <Phone aria-hidden="true" className="text-accent h-5 w-5" />
              Call
            </a>
          ) : (
            <Link href={channelsHref} className={item}>
              <Phone aria-hidden="true" className="text-accent h-5 w-5" />
              Call
            </Link>
          )}
        </li>
        <li>
          {whatsapp ? (
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className={item}
            >
              <MessageCircle aria-hidden="true" className="text-whatsapp h-5 w-5" />
              WhatsApp
            </a>
          ) : (
            <Link href={channelsHref} className={item}>
              <MessageCircle aria-hidden="true" className="text-whatsapp h-5 w-5" />
              WhatsApp
            </Link>
          )}
        </li>
        <li>
          <Link
            href={siteConfig.cta.href}
            className="bg-brand hover:bg-brand-dark flex min-h-12 items-center justify-center gap-2 rounded-full px-3 text-center text-[0.8125rem] leading-tight font-semibold text-white"
          >
            <CalendarCheck aria-hidden="true" className="text-accent-bright h-4 w-4 shrink-0" />
            {siteConfig.cta.label}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
