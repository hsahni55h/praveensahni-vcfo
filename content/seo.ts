import { yearsOfExperience } from "./profile";

/**
 * Search and social-sharing text for each page: the browser tab title and the summary
 * shown by Google, WhatsApp and LinkedIn. Legal pages take theirs from content/legal.ts.
 */
export const pageSeo = {
  "/": {
    // The home page uses the site title from content/site.ts.
    title: undefined,
    description: `Virtual CFO and Chartered Accountant services from CA Praveen Sahni: ${yearsOfExperience} years in finance, 20 of them in listed companies.`,
  },
  "/about": {
    title: "About",
    description: `Praveen Sahni is a Chartered Accountant and serving CFO with ${yearsOfExperience} years in finance, 20 of them in listed manufacturing companies.`,
  },
  "/services": {
    title: "Services",
    description:
      "Virtual CFO & Advisory (planning, MIS, funding, valuation, governance) and CA & Compliance Services (tax, GST, audit, ROC, government subsidies and incentives).",
  },
  "/how-we-work": {
    title: "How we work",
    description:
      "Monthly retainer, one-off project or a single consultation. Scope and fees are agreed upfront after a short call.",
  },
  "/contact": {
    title: "Contact",
    description: "Request a consultation about Virtual CFO, CA or government subsidy services.",
  },
} as const satisfies Record<string, { title: string | undefined; description: string }>;
