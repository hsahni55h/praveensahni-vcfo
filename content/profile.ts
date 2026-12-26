/** Facts about Praveen, as provided by him. Keep these accurate; do not embellish. */

/** Single source for the headline figure, so every page stays in sync. */
export const yearsOfExperience = 29;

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
  `Praveen Sahni qualified as a Chartered Accountant in 1998 and has ${yearsOfExperience} years in finance, 20 of them in SEBI-listed manufacturing companies.`,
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
