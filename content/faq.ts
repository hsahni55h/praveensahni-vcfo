// DRAFT answers: to be reviewed with Praveen before launch.
export type Faq = { question: string; answer: string; featured?: boolean };

export const faqs: readonly Faq[] = [
  {
    question: "What is a virtual CFO?",
    answer:
      "A virtual CFO is an experienced finance leader who works with your business part-time, usually remotely. You get planning, reporting and financial judgement at a senior level, without the cost of a full-time CFO.",
    featured: true,
  },
  {
    question: "Do you also handle tax, GST and audit work?",
    answer:
      "Yes. Alongside virtual CFO work, the practice offers Chartered Accountant services: income tax, GST, audit and assurance, company compliance, bookkeeping and certifications.",
    featured: true,
  },
  {
    question: "How are fees decided?",
    answer:
      "Fees are agreed upfront after a short call, once we understand the scope. There are no surprises later: you know what you are paying for before any work starts.",
    featured: true,
  },
  {
    question: "Do we need to meet in person?",
    answer:
      "Most work happens online through calls, shared documents and WhatsApp. In-person meetings can be arranged where they genuinely help.",
    featured: true,
  },
  {
    question: "What size of business do you work with?",
    answer:
      "Typically owner-managed and growing businesses, especially in manufacturing, that have outgrown basic bookkeeping but are not ready for a full-time CFO. Individuals are welcome for tax work.",
  },
  {
    question: "How quickly can you start?",
    answer:
      "After the first call and an agreed scope, work can usually begin within a short time. Urgent compliance deadlines are prioritised.",
  },
  {
    question: "Will you work with our existing accountant?",
    answer:
      "Yes. A virtual CFO often works alongside an in-house accountant or an external firm, adding planning and oversight rather than replacing them.",
  },
  {
    question: "How is our information kept confidential?",
    answer:
      "Your information is used only for the work you have asked for, shared only with people who need it, and handled in line with professional confidentiality obligations.",
  },
];

export const featuredFaqs = faqs.filter((faq) => faq.featured);
