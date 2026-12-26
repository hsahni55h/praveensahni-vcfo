/** Headings and copy for each page. Copy: website copy v2, reviewed by Praveen. */
import { serviceAreas } from "./services";

export const placeholders = {
  photo: "Photo coming soon",
  details: "Details coming soon",
  draft: "Draft",
} as const;

export const homeCopy = {
  hero: {
    personName: "CA Praveen Sahni",
    personNote: "Chartered Accountant since 1998",
    headline: "Beyond accounting. Towards profitable business growth.",
    subheadline:
      "Strategic Virtual CFO and business advisory for manufacturing and growing businesses.",
    text: "We work with promoters and management teams to improve profitability, strengthen financial discipline and controls, optimise working capital and raise operational efficiency, with practical guidance from planning to plant floor.",
    tags: ["Profitability improvement", "Financial discipline", "Operational excellence"],
    secondaryCta: { label: "Explore services", href: "/services" },
  },
  partner: {
    eyebrow: "Our role",
    title: "A strategic partner in your business journey",
    paragraphs: [
      "A growing business needs more than routine accounting and compliance. It needs timely financial information, effective controls and continuous management guidance.",
      "We work as an extended finance and advisory partner. We help management understand performance, find improvement opportunities, manage risk and make informed decisions.",
    ],
    objective: {
      label: "Our objective",
      text: "To help your business improve profitability, strengthen systems, optimise resources and achieve sustainable growth.",
    },
  },
  services: {
    eyebrow: "Services",
    title: "What we do",
    linkLabel: "Learn more",
    allLabel: "See all services",
  },
  gains: { eyebrow: "Outcomes", title: "What management gains" },
  modernCfo: {
    eyebrow: "Modern CFO advisory",
    title: "Smarter management through automation, data analytics and AI",
    text: "Don't just collect business data. Convert it into business intelligence. We help management get the most from existing ERP and accounting systems through automated reporting, AI-assisted analysis and exception alerts. The result is faster information, better accuracy, stronger control and timely corrective action.",
    smallPrint:
      "AI is used as an analysis aid, with data validation, confidentiality safeguards and human review.",
    link: { label: "Digital finance services", slug: "digital-finance-ai-mis" },
  },
  dashboard: {
    eyebrow: "Sample dashboard",
    title: "Management intelligence, not just accounts",
    text: "An example of the monthly performance view we help management set up.",
  },
  approach: { eyebrow: "Our approach", title: "From information to improvement" },
  whyUs: {
    eyebrow: "Why work with us",
    title: "We don't just report numbers. We help improve them.",
  },
} as const;

/** The closing band on most pages. */
export const ctaCopy = {
  title: "Is your business performing to its full potential?",
  text: "You may have a good product, a capable team and a growing customer base. Let's look together at where profitability, efficiency and financial discipline can improve.",
} as const;

export const aboutCopy = {
  eyebrow: "About",
  title: "About Praveen Sahni",
  intro:
    "A Chartered Accountant who has spent his career inside the finance function of manufacturing businesses.",
  philosophy:
    "We don't just manage your accounts. We partner with you to manage your business better: improve profitability, strengthen controls, optimise operations and achieve sustainable growth.",
  philosophyLabel: "Our philosophy",
  storyTitle: "His story",
  whoWeWorkWith: {
    eyebrow: "Clients",
    title: "Who we work with",
    text: "Manufacturing SMEs and mid-sized companies, promoters and family-run businesses, mainly in technical textiles, paper and packaging, sugar, automobile ancillary and FMCG/food.",
  },
  timeline: { eyebrow: "Career", title: "Career timeline" },
  results: { eyebrow: "Track record", title: "Selected results" },
  qualifications: { eyebrow: "Credentials", title: "Education and qualifications" },
  industries: { eyebrow: "Industries", title: "Industries he knows from the inside" },
  values: { eyebrow: "Values", title: "How we work with clients" },
} as const;

export const servicesCopy = {
  eyebrow: "Services",
  title: "Services",
  intro: "One partner across finance, operations, controls, compliance and technology.",
  closing:
    "We help management gain better control over every aspect of business: finance, operations, people, processes and performance.",
  linkLabel: "Explore",
  areaEyebrow: "Service area",
  groupsTitle: "What we do",
  clientBenefitLabel: "Client benefit",
  nextLabel: "Next service",
  backLabel: "All services",
} as const;

export const howWeWorkCopy = {
  eyebrow: "How we work",
  title: "How we work",
  intro:
    "Clear scope, fees agreed upfront and a steady rhythm of work. Choose the kind of engagement that suits you.",
  approach: { eyebrow: "Our approach", title: "From information to improvement" },
  models: { eyebrow: "Engagements", title: "Three ways to work together" },
  steps: { eyebrow: "Getting started", title: "What happens after you get in touch" },
  faq: { eyebrow: "FAQ", title: "Frequently asked questions" },
} as const;

export const contactCopy = {
  eyebrow: "Contact",
  title: "Contact",
  intro: "Tell us a little about your business and what you need, and we will get back to you.",
  form: {
    title: "Send an enquiry",
    notLive: "This form is a preview and is not sending messages yet. It will be switched on soon.",
    submit: "Send enquiry",
    serviceOptions: [...serviceAreas.map((area) => area.title), "Other"],
  },
  channels: { title: "Other ways to reach us" },
  location: { title: "Location", hoursTitle: "Working hours (IST)" },
} as const;
