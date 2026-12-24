/** Facts about Praveen, as provided by him. Keep these accurate; do not embellish. */

/** Single source for the headline figure, so every page stays in sync. */
export const yearsOfExperience = 29;

/** Current role, shown in the hero and on the About page. */
export const currentRole = {
  title: "CFO",
  company: "Khosla Profil Pvt. Ltd.",
  since: "2024",
} as const;

/** Shown in the trust strip under the home page hero and on the About page. */
export const credentials = [
  { value: String(yearsOfExperience), label: "years in finance" },
  { value: "20", label: "years in SEBI-listed companies" },
  { value: "18+", label: "years in senior finance leadership" },
  { value: "100+", label: "finance professionals trained and mentored" },
] as const;

// DRAFT descriptions: one line each, to be confirmed with Praveen.
export const industries = [
  { name: "Technical textiles", text: "Specialised products, export markets and subsidy claims." },
  { name: "Paper and packaging", text: "Energy-heavy costs, raw material swings and large capex." },
  { name: "Sugar", text: "Seasonal crushing cycles, by-products and regulated pricing." },
  { name: "Automobile ancillary", text: "Component costing and demanding OEM customers." },
  { name: "FMCG and food", text: "Thin margins, distribution and fast-moving working capital." },
] as const;

// DRAFT copy: to be reviewed with Praveen.
export const aboutParagraphs = [
  `Praveen Sahni qualified as a Chartered Accountant in 1998 and has ${yearsOfExperience} years in finance, 20 of them in SEBI-listed manufacturing companies. He is currently CFO of ${currentRole.company}, and earlier served as Acting CFO of N R Agarwal Industries Ltd for nearly two years.`,
  "His work has covered capex fund raising, treasury and banking, working capital, tax, audit, Ind AS reporting and board reporting, across technical textiles, paper and packaging, sugar, automobile ancillary and FMCG.",
  "He has led finance teams throughout his career and has trained and mentored more than 100 finance professionals. Through his practice he brings that experience to growing businesses as a virtual CFO, and as a Chartered Accountant for tax, audit, compliance and government incentive work.",
] as const;

/** Selected results from his career, taken from his CV. */
export const selectedResults = [
  {
    figure: "₹850 Cr",
    text: "capex funding raised, including debt syndication and rating agency work",
  },
  { figure: "₹199 Cr", text: "GST credits recovered; DGGI audit closed with zero penalties" },
  { figure: "21 days", text: "quarterly close, down from 40 to 45 days" },
  { figure: "₹60 lakh", text: "annual interest savings through active treasury management" },
  { figure: "10 days", text: "taken out of the working capital cycle" },
  { figure: "TUFS", text: "subsidy and state incentive recoveries that improved project returns" },
] as const;

/** Placeholder until Praveen provides a quote in his own words. */
export const personalQuote: string | undefined = undefined;

// DRAFT copy.
export const whyUs = [
  {
    title: "Senior experience",
    text: `${yearsOfExperience} years in finance, 20 of them in listed companies, and a serving CFO today. You get judgement that has been tested, not a junior learning on your books.`,
  },
  {
    title: "Industry depth",
    text: "Decades inside manufacturing businesses across five industries. Your costing, margins and working capital are familiar ground.",
  },
  {
    title: "Personal attention",
    text: "You work directly with the Chartered Accountant himself, not a rotating team. One person who knows your business.",
  },
] as const;

/** Career history from his CV. One short highlight per role. */
export const careerTimeline = [
  {
    years: "2024 – present",
    role: "Chief Financial Officer",
    company: "Khosla Profil Pvt. Ltd.",
    location: "Mumbai",
    highlight: "₹60 lakh annual interest savings and TUFS and state incentive recoveries.",
  },
  {
    years: "2020 – 2024",
    role: "AVP, Finance & Accounts (Acting CFO for nearly two years)",
    company: "N R Agarwal Industries Ltd (listed)",
    location: "Mumbai",
    highlight: "Raised ₹850 Cr for capex and cut quarterly close from 40–45 to 21 days.",
  },
  {
    years: "2011 – 2020",
    role: "General Manager, Finance & Accounts",
    company: "BILT Graphic Paper Products Ltd",
    location: "Chandrapur",
    highlight: "Recovered ₹199 Cr in GST credits with zero penalties in a DGGI audit.",
  },
  {
    years: "2008 – 2011",
    role: "Deputy General Manager, Finance & Accounts",
    company: "Ballarpur Industries Ltd",
    location: "Yamunanagar",
    highlight: "Cut costs by up to 12% and improved margins by 5%.",
  },
  {
    years: "2004 – 2008",
    role: "Senior Manager, Finance & Accounts",
    company: "DCM Shriram Ltd (DSCL Sugar)",
    location: "Ajbapur, Uttar Pradesh",
    highlight: "Moved finance from Tally to SAP and handled Sugar Incentive Policy claims.",
  },
  {
    years: "1999 – 2004",
    role: "Deputy Manager, Accounts & MIS",
    company: "Vadilal Industries Ltd",
    location: "Bareilly, Uttar Pradesh",
    highlight: "Set up the accounts team and systems, and multi-state indirect tax.",
  },
  {
    years: "1996 – 1999",
    role: "Accounts Officer",
    company: "Engineers Combine (ancillary of Maruti Udyog Ltd)",
    location: "Gurgaon",
    highlight: "Product costing, profit analysis and sales tax assessments.",
  },
] as const;

export const qualifications = [
  { title: "Chartered Accountant", detail: "ICAI, 1998" },
  { title: "Independent Director Certification", detail: "IICA, 2021" },
  { title: "ICWA Final, Group II cleared", detail: "ICMAI" },
  {
    title: "M.Com",
    detail: "Financial Accounting & Operations Management, C.C.S. University, Meerut",
  },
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
