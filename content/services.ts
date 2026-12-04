export type Service = {
  slug: string;
  title: string;
  summary: string;
  points: readonly string[];
};

// DRAFT services, written from Praveen's background. Review and confirm each with him.
export const services: readonly Service[] = [
  {
    slug: "planning-and-budgeting",
    title: "Financial planning and budgeting",
    summary:
      "A realistic plan for the year ahead, and a way to track whether the business is on it.",
    points: [
      "Annual budgets and rolling forecasts",
      "Targets by product, plant or business unit",
      "Regular budget versus actual reviews",
    ],
  },
  {
    slug: "reporting-and-mis",
    title: "Management reporting (MIS)",
    summary: "Reports that owners and managers actually read, and can make decisions from.",
    points: [
      "Monthly MIS pack with the few numbers that matter",
      "Profit and loss, balance sheet and cash view",
      "Commentary that explains the numbers in plain language",
    ],
  },
  {
    slug: "cash-and-working-capital",
    title: "Cash flow and working capital",
    summary: "Keep cash predictable by managing receivables, payables and inventory together.",
    points: [
      "Short-term cash flow forecasting",
      "Receivable, payable and inventory discipline",
      "Early warning when cash is getting tight",
    ],
  },
  {
    slug: "costing-and-margins",
    title: "Costing and margin analysis",
    summary: "Know what each product really costs and where margin is being lost.",
    points: [
      "Product and process costing for manufacturers",
      "Pricing and margin analysis",
      "Cost-reduction opportunities worth pursuing",
    ],
  },
  {
    slug: "banking-and-funding",
    title: "Banking and funding support",
    summary:
      "Prepare for conversations with lenders and investors, and strengthen those relationships.",
    points: [
      "Credit facility reviews and renewals",
      "Information packs and projections for lenders",
      "Support through funding discussions",
    ],
  },
  {
    slug: "controls-and-compliance",
    title: "Controls and compliance coordination",
    summary: "Sound processes and audit readiness, so compliance stops being a scramble.",
    points: [
      "Review of financial processes and internal controls",
      "Coordination with auditors and advisers",
      "Calendar and checklists for statutory deadlines",
    ],
  },
];
