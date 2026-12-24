/**
 * Single source of truth for site-wide details.
 * DRAFT content: to be replaced with real details from Praveen.
 */
import { yearsOfExperience } from "./profile";

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink & { children?: readonly NavLink[] };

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
      children: [
        {
          label: "Virtual CFO",
          href: "/services#virtual-cfo",
          description: "Planning, reporting, cash and funding",
        },
        {
          label: "CA & compliance",
          href: "/services#ca-services",
          description: "Tax, GST, audit and compliance",
        },
        {
          label: "Subsidies & incentives",
          href: "/services#subsidies",
          description: "Government subsidies, export and state incentives",
        },
      ],
    },
    { label: "How we work", href: "/how-we-work" },
    { label: "Contact", href: "/contact" },
  ] satisfies readonly NavItem[],
  footer: {
    services: [
      { label: "Virtual CFO", href: "/services#virtual-cfo" },
      { label: "CA & compliance", href: "/services#ca-services" },
      { label: "Subsidies & incentives", href: "/services#subsidies" },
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
