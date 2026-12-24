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
      "Yes. The second track, CA & Compliance Services, covers taxation and transfer pricing, GST, accounting and bookkeeping, audit and assurance, business registration and ROC compliance, secretarial support, services for individuals, and government subsidies and incentives.",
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
    question: "Can you help us claim government subsidies and incentives?",
    answer:
      "Yes, as part of CA & Compliance Services. This includes central and state capital and interest subsidies such as TUFS and state industrial policy incentives, export incentives like duty drawback, road tax and other state claims, and EPCG licence compliance and export obligation tracking.",
  },
  {
    question: "Can you help us raise a loan or project funding?",
    answer:
      "Yes, as part of the Virtual CFO & Advisory track. Support covers project reports and CMA data, bank and lender discussions, debt syndication and credit rating agency liaison, based on years of doing this inside listed companies.",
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
