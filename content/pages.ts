/** Headings and short copy for each page. DRAFT: to be reviewed with Praveen. */
import { yearsOfExperience } from "./profile";

export const placeholders = {
  photo: "Photo coming soon",
  details: "Details coming soon",
  draft: "Draft",
} as const;

export const homeCopy = {
  hero: {
    /** Shown first and largest, so visitors see the person before the firm. */
    personName: "CA Praveen Sahni",
    signatureNote: "Chartered Accountant since 1998",
    headline: "A seasoned CFO for your business, without the full-time cost.",
    intro: `Virtual CFO and Chartered Accountant services from Praveen Sahni, a CA with ${yearsOfExperience} years of finance leadership in manufacturing and listed companies.`,
    whatsappLabel: "WhatsApp",
  },
  tracks: {
    eyebrow: "What we do",
    title: "Two ways we can help",
    description:
      "Most clients start with one and add the other as they grow. Both are handled personally.",
    linkLabel: "Explore",
  },
  whyUs: { eyebrow: "Why work with us", title: "Experience you can lean on" },
  industries: {
    eyebrow: "Industries",
    title: "Built on years inside manufacturing businesses",
    description: "Finance looks different on a shop floor than in a spreadsheet.",
  },
  process: { eyebrow: "How we work", title: "Simple to start, easy to keep going" },
  faq: { eyebrow: "Questions", title: "Frequently asked", moreLabel: "See all questions" },
} as const;

export const ctaCopy = {
  title: "Let us talk about your numbers",
  text: "A short, no-obligation call is the best way to see whether we are the right fit for your business.",
} as const;

export const aboutCopy = {
  eyebrow: "About",
  title: "About Praveen Sahni",
  intro:
    "A Chartered Accountant who has spent his career inside the finance function of manufacturing businesses.",
  quotePlaceholder: "A short quote from Praveen, in his own words, will go here.",
  storyTitle: "His story",
  timeline: { eyebrow: "Career", title: "Career timeline", note: "Career details coming soon." },
  qualifications: { eyebrow: "Credentials", title: "Qualifications and memberships" },
  industries: { eyebrow: "Industries", title: "Industries he knows from the inside" },
  values: { eyebrow: "Approach", title: "How we work with clients" },
} as const;

export const servicesCopy = {
  eyebrow: "Services",
  title: "Services",
  intro:
    "One practice, two tracks. Take a single service or a broader role; the scope is agreed upfront and reviewed as your business grows.",
} as const;

export const howWeWorkCopy = {
  eyebrow: "How we work",
  title: "How we work",
  intro:
    "Clear scope, fees agreed upfront and a steady rhythm of work. Choose the kind of engagement that suits you.",
  models: { eyebrow: "Engagements", title: "Three ways to work together" },
  steps: { eyebrow: "Getting started", title: "What happens after you get in touch" },
  faq: { eyebrow: "FAQ", title: "Frequently asked questions" },
} as const;

export const contactCopy = {
  eyebrow: "Contact",
  title: "Contact",
  intro:
    "Start with a short, no-obligation conversation. Tell us a little about your business and what you need.",
  form: {
    title: "Request a consultation",
    notLive: "This form is a preview and is not sending messages yet. It will be switched on soon.",
    submit: "Send request",
    serviceOptions: ["Virtual CFO", "Income tax", "GST", "Audit", "Other"],
  },
  channels: { title: "Other ways to reach us" },
  location: { title: "Location", hoursTitle: "Working hours (IST)" },
} as const;
