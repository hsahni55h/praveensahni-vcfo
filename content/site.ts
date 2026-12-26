/**
 * Single source of truth for site-wide details.
 * DRAFT content: to be replaced with real details from Praveen.
 */
import { yearsOfExperience } from "./profile";
import { serviceAreaHref, serviceAreas, type IconName } from "./services";

export type NavLink = { label: string; href: string };
/** A Services menu entry: one service area, with its one-line summary. */
export type NavChild = NavLink & { description: string; icon: IconName };
export type NavItem = NavLink & { children?: readonly NavChild[] };

/** The Services menu is built from content/services.ts, so it always lists every area. */
const servicesMenu: readonly NavChild[] = serviceAreas.map((area) => ({
  label: area.title,
  href: serviceAreaHref(area),
  description: area.tagline,
  icon: area.icon,
}));

// The firm name lives here only. Change it once and every page follows.
const name = "Praveen Sahni & Co.";
const tagline = "Chartered Accountants · Virtual CFO";

export const siteConfig = {
  name,
  tagline,
  title: `${name} | ${tagline}`,
  description: `Strategic Virtual CFO and business advisory for manufacturing and growing businesses, from a Chartered Accountant with ${yearsOfExperience} years in finance.`,
  // Filled in once confirmed. Never invent these. Anything left undefined shows as "coming soon".
  contact: {
    email: undefined as string | undefined,
    whatsapp: undefined as string | undefined, // digits with country code, e.g. "919800000000"
    phone: undefined as string | undefined, // display format, e.g. "+91 98000 00000"
    bookingUrl: undefined as string | undefined, // Cal.com / Calendly link
    location: undefined as string | undefined, // e.g. "City, State, India"
    hours: undefined as string | undefined, // e.g. "Monday to Saturday, 10:00 to 18:00 IST"
  },
  cta: { label: "Get in touch", href: "/contact#enquiry" },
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
    services: serviceAreas.map((area) => ({ label: area.title, href: serviceAreaHref(area) })),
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
    ...serviceAreas.map(serviceAreaHref),
    "/how-we-work",
    "/contact",
    "/privacy",
    "/terms",
    "/disclaimer",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
