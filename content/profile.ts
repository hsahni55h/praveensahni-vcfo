/** Facts about Praveen, as provided by him. Keep these accurate; do not embellish. */

/** Single source for the headline figure, so every page stays in sync. */
export const yearsOfExperience = 27;

/** Shown in the trust strip under the home page hero and on the About page. */
export const credentials = [
  { value: String(yearsOfExperience), label: "years in finance leadership" },
  { value: "20", label: "years in listed companies" },
  { value: "1998", label: "Chartered Accountant since" },
  { value: "CFO", label: "former Acting CFO" },
] as const;

// DRAFT descriptions: one line each, to be confirmed with Praveen.
export const industries = [
  { name: "Automobile", text: "Plant budgets, component costing and long supply chains." },
  { name: "Food", text: "Thin margins, perishable stock and seasonal demand." },
  { name: "FMCG", text: "Distribution, trade spend and fast-moving working capital." },
  { name: "Sugar", text: "Seasonal crushing cycles, by-products and regulated pricing." },
  { name: "Paper and packaging", text: "Energy-heavy costs, raw material swings and capacity." },
  { name: "Technical textiles", text: "Specialised products, export markets and project costing." },
] as const;

// DRAFT copy: to be reviewed and rewritten with Praveen.
export const aboutParagraphs = [
  `Praveen Sahni is a Chartered Accountant who qualified in 1998 and has spent ${yearsOfExperience} years running finance in manufacturing businesses. Twenty of those years were in listed companies, where reporting is scrutinised and accuracy is not optional.`,
  "He has carried CFO responsibilities, including two years as Acting CFO, and has worked across automobile, food, FMCG, sugar, paper and packaging, and technical textiles.",
  "Through his practice he offers that experience in two ways: as a virtual CFO for growing businesses that need senior finance leadership but not a full-time hire, and as a Chartered Accountant for tax, audit and compliance work.",
] as const;

/** Placeholder until Praveen provides a quote in his own words. */
export const personalQuote: string | undefined = undefined;

// DRAFT copy.
export const whyUs = [
  {
    title: "Senior experience",
    text: `${yearsOfExperience} years in finance leadership, 20 of them in listed companies. You get judgement that has been tested, not a junior learning on your books.`,
  },
  {
    title: "Industry depth",
    text: "Years inside manufacturing businesses across six industries. Your costing, margins and working capital are familiar ground.",
  },
  {
    title: "Personal attention",
    text: "You work directly with the Chartered Accountant himself, not a rotating team. One person who knows your business.",
  },
] as const;

// PLACEHOLDER entries: replace with Praveen's real career history.
export const careerTimeline = [
  {
    years: "Years to be added",
    role: "Role to be added",
    company: "Company to be added",
    achievement: "Key achievement to be added.",
  },
  {
    years: "Years to be added",
    role: "Acting CFO",
    company: "Company to be added",
    achievement: "Key achievement to be added.",
  },
  {
    years: "Years to be added",
    role: "Role to be added",
    company: "Company to be added",
    achievement: "Key achievement to be added.",
  },
  {
    years: "1998",
    role: "Qualified as a Chartered Accountant",
    company: "Institute of Chartered Accountants of India (ICAI)",
    achievement: undefined,
  },
] as const;

export const qualifications = [
  { title: "Chartered Accountant", detail: "Qualified in 1998" },
  { title: "Member, ICAI", detail: "Institute of Chartered Accountants of India" },
  { title: "Further qualifications", detail: "Details coming soon", placeholder: true },
] as const;

// DRAFT copy.
export const values = [
  { title: "Integrity", text: "Straight answers, even when they are not the ones you hoped for." },
  { title: "Accuracy", text: "Numbers you can sign, file and make decisions on." },
  { title: "Confidentiality", text: "Your financial information stays between us." },
  { title: "Plain language", text: "Finance explained without jargon, so you can act on it." },
] as const;

// DRAFT copy.
export const processSteps = [
  {
    title: "A conversation",
    text: "A short call to understand your business, your numbers and where finance is getting in the way.",
  },
  {
    title: "A clear scope",
    text: "We agree what you need, how often, and what good looks like, before any work starts.",
  },
  {
    title: "A steady rhythm",
    text: "Regular reviews, honest reporting and practical recommendations you can act on.",
  },
] as const;
