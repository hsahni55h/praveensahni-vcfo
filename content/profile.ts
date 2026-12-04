/** Facts about Praveen, as provided by him. Keep these accurate; do not embellish. */

/** Single source for the headline figure, so every page stays in sync. */
export const yearsOfExperience = 27;

export const credentials = [
  { value: String(yearsOfExperience), label: "years in finance leadership" },
  { value: "20", label: "years in listed companies" },
  { value: "1998", label: "qualified as a Chartered Accountant" },
] as const;

export const industries = [
  "Automobile",
  "Food",
  "FMCG",
  "Sugar",
  "Paper and packaging",
  "Technical textiles",
] as const;

// DRAFT copy: to be reviewed and rewritten with Praveen.
export const aboutParagraphs = [
  `Praveen Sahni is a Chartered Accountant who qualified in 1998 and has spent ${yearsOfExperience} years running finance in manufacturing businesses. Twenty of those years were in listed companies, where reporting is scrutinised and accuracy is not optional.`,
  "He has carried CFO responsibilities, including two years as Acting CFO, and has worked across automobile, food, FMCG, sugar, paper and packaging, and technical textiles.",
  "As a virtual CFO, he offers that experience to growing businesses that need senior finance leadership but not a full-time hire: clear numbers, sound planning and a steady hand on cash.",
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
