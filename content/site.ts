/**
 * Single source of truth for site-wide details.
 * DRAFT content: to be replaced with real details from Praveen.
 */
import { yearsOfExperience } from "./profile";

export const siteConfig = {
  name: "Praveen Sahni",
  title: "Praveen Sahni | Virtual CFO",
  tagline: "Virtual CFO services for growing businesses.",
  description: `Virtual CFO services from a Chartered Accountant with ${yearsOfExperience} years of experience in manufacturing and listed companies.`,
  // Filled in once confirmed. Never invent these.
  contact: {
    email: undefined as string | undefined,
    whatsapp: undefined as string | undefined, // digits with country code, e.g. "919800000000"
    bookingUrl: undefined as string | undefined, // Cal.com / Calendly link
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
