/**
 * Single source of truth for site-wide details.
 * DRAFT content: to be replaced with real details from Praveen.
 */
import { yearsOfExperience } from "./profile";
import { serviceTracks } from "./services";

export type NavLink = { label: string; href: string };
/** A heading in the Services menu (a category) with its own links (the services). */
export type NavGroup = NavLink & { links: readonly NavLink[] };
/** A Services menu column (a track) and its categories. */
export type NavColumn = NavLink & { groups: readonly NavGroup[] };
export type NavItem = NavLink & { children?: readonly NavColumn[] };

/** The Services menu is built from content/services.ts, so it always lists every service. */
const servicesMenu: readonly NavColumn[] = serviceTracks.map((track) => ({
  label: track.title,
  href: `/services#${track.id}`,
  groups: track.categories.map((category) => ({
    label: category.title,
    href: `/services#${category.id}`,
    links: category.services.map((service) => ({
      label: service.title,
      href: `/services#${service.slug}`,
    })),
  })),
}));

// The firm name lives here only. Change it once and every page follows.
const name = "Praveen Sahni & Co.";
const tagline = "Chartered Accountants · Virtual CFO";

export const siteConfig = {
  name,
  tagline,
  title: `${name} | ${tagline}`,
  description: `Virtual CFO, Chartered Accountant and government subsidy services from a CA with ${yearsOfExperience} years of experience in manufacturing and listed companies.`,
  // Filled in once confirmed. Never invent these. Anything left undefined shows as "coming soon".
  contact: {
    email: undefined as string | undefined,
    whatsapp: undefined as string | undefined, // digits with country code, e.g. "919800000000"
    phone: undefined as string | undefined, // display format, e.g. "+91 98000 00000"
    bookingUrl: undefined as string | undefined, // Cal.com / Calendly link
    location: undefined as string | undefined, // e.g. "City, State, India"
    hours: undefined as string | undefined, // e.g. "Monday to Saturday, 10:00 to 18:00 IST"
  },
  cta: { label: "Book a consultation", href: "/contact#consultation" },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Services",
      href: "/services",
      children: servicesMenu,
    },
    { label: "How we work", href: "/how-we-work" },
    { label: "Contact", href: "/contact" },
  ] satisfies readonly NavItem[],
  footer: {
    services: [
      ...serviceTracks.map((track) => ({ label: track.title, href: `/services#${track.id}` })),
      { label: "Government subsidies & incentives", href: "/services#subsidies" },
    ],
    firm: [
      { label: "About", href: "/about" },
      { label: "How we work", href: "/how-we-work" },
      { label: "FAQ", href: "/how-we-work#faq" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
    usefulLinks: [
      { label: "Income Tax e-filing portal", href: "https://www.incometax.gov.in/" },
      { label: "GST portal", href: "https://www.gst.gov.in/" },
      { label: "Ministry of Corporate Affairs (MCA)", href: "https://www.mca.gov.in/" },
      { label: "ICAI", href: "https://www.icai.org/" },
    ],
  },
  // Every public page, used for the sitemap.
  routes: [
    "/",
    "/about",
    "/services",
    "/how-we-work",
    "/contact",
    "/privacy",
    "/terms",
    "/disclaimer",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
