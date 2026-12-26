import { yearsOfExperience } from "./profile";
import { serviceAreaHref, serviceAreas } from "./services";

type Seo = { title: string | undefined; description: string };

/**
 * Search and social-sharing text for each page: the browser tab title and the summary
 * shown by Google, WhatsApp and LinkedIn. Service area pages take theirs from
 * content/services.ts; legal pages from content/legal.ts.
 */
const staticPageSeo = {
  "/": {
    // The home page uses the site title from content/site.ts.
    title: undefined,
    description: `Strategic Virtual CFO and business advisory for manufacturing and growing businesses, from CA Praveen Sahni: ${yearsOfExperience} years in finance.`,
  },
  "/about": {
    title: "About",
    description: `Praveen Sahni is a Chartered Accountant and serving CFO with ${yearsOfExperience} years in finance, 20 of them in listed manufacturing companies.`,
  },
  "/services": {
    title: "Services",
    description:
      "Virtual CFO, profitability, manufacturing cost, internal audit, tax, compliance, funding, forex and digital finance: one partner for growing businesses.",
  },
  "/how-we-work": {
    title: "How we work",
    description:
      "Understand, analyse, recommend, implement, monitor. Monthly retainer, one-off project or a single consultation, with scope and fees agreed upfront.",
  },
  "/contact": {
    title: "Contact",
    description:
      "Get in touch about Virtual CFO, business advisory, audit, tax and compliance services.",
  },
} as const satisfies Record<string, Seo>;

const serviceAreaSeo: Record<string, Seo> = Object.fromEntries(
  serviceAreas.map((area) => [
    serviceAreaHref(area),
    { title: area.title, description: area.seoDescription },
  ]),
);

export const pageSeo: typeof staticPageSeo & Record<string, Seo> = {
  ...staticPageSeo,
  ...serviceAreaSeo,
};
