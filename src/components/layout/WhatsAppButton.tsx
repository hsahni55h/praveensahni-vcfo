import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@content/site";

/**
 * Floating WhatsApp button on every page. Until a number is configured it points to the
 * contact options instead, so it never links to an invented number.
 */
export function WhatsAppButton() {
  const { whatsapp } = siteConfig.contact;
  const classes =
    "bg-whatsapp fixed right-5 bottom-5 z-30 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg shadow-slate-900/25 transition-transform hover:scale-105 sm:right-8 sm:bottom-8 motion-reduce:hover:scale-100";
  const icon = <MessageCircle aria-hidden="true" className="h-7 w-7" strokeWidth={2} />;

  // Wrapped in a landmark so every bit of page content sits in one.
  if (whatsapp) {
    return (
      <aside aria-label="WhatsApp" className="hidden md:block">
        <a
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp (opens in a new tab)"
          className={classes}
        >
          {icon}
        </a>
      </aside>
    );
  }
  return (
    <aside aria-label="WhatsApp" className="hidden md:block">
      <Link
        href="/contact#channels"
        aria-label="WhatsApp: number coming soon. See contact options"
        title="WhatsApp number coming soon"
        className={classes}
      >
        {icon}
      </Link>
    </aside>
  );
}
