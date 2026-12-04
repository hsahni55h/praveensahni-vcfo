/**
 * Single source of truth for site-wide details.
 * Placeholder copy: to be replaced with real content from Praveen.
 */
export const siteConfig = {
  name: "Praveen Sahni",
  title: "Praveen Sahni | Virtual CFO",
  tagline: "Virtual CFO services for growing businesses.",
  description:
    "Virtual CFO services from a Chartered Accountant with 27 years of experience in manufacturing and listed companies.",
  // Contact details are filled in once confirmed. Never invent them.
  contact: {
    email: undefined as string | undefined,
    whatsapp: undefined as string | undefined,
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
