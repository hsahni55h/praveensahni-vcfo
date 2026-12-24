// DRAFT copy for the How we work page. No prices: fees are agreed after a call.

export const engagementModels = [
  {
    title: "Monthly retainer",
    bestFor: "Ongoing virtual CFO support",
    text: "A regular rhythm of reporting, reviews and advice, with a fixed scope agreed upfront and reviewed as the business grows.",
    points: [
      "Monthly MIS and review call",
      "Budgets, forecasts and cash planning",
      "On-call advice",
    ],
  },
  {
    title: "One-off project",
    bestFor: "A defined piece of work",
    text: "A clear deliverable with a start and an end, such as a project report for a bank loan, a costing exercise or a controls review.",
    points: [
      "Fixed scope and timeline",
      "Project reports and CMA data",
      "Audits and certifications",
    ],
  },
  {
    title: "Consultation",
    bestFor: "A specific question",
    text: "A focused session to think through a decision, a tax question or a problem in your numbers, with practical next steps.",
    points: ["One session, one topic", "Written summary of next steps", "No ongoing commitment"],
  },
] as const;

export const afterYouGetInTouch = [
  {
    title: "You reach out",
    text: "Send the form, a WhatsApp message or an email with a line about your business and what you need.",
  },
  {
    title: "A short call",
    text: "We talk through your situation, usually within a couple of working days, to see whether we are a good fit.",
  },
  {
    title: "Scope and fees, upfront",
    text: "You receive a clear scope and fee before any work starts. Nothing is billed without your agreement.",
  },
  {
    title: "Work begins",
    text: "We collect what is needed, agree a rhythm of check-ins and get started.",
  },
] as const;

export const feesNote =
  "Fees are agreed upfront after a short call, based on the scope of work. No hidden charges.";
