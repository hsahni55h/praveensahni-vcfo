/**
 * The practice has two tracks. Virtual CFO leads; CA services sit alongside it.
 * DRAFT services, written from Praveen's background. Review and confirm each with him.
 */

/** Icon names map to icons in src/components/ui/Icon.tsx. */
export type IconName =
  | "planning"
  | "reporting"
  | "cash"
  | "costing"
  | "banking"
  | "controls"
  | "incomeTax"
  | "gst"
  | "audit"
  | "company"
  | "bookkeeping"
  | "certificate";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  points: readonly string[];
  icon: IconName;
};

export type ServiceTrack = {
  id: "virtual-cfo" | "ca-services";
  eyebrow: string;
  title: string;
  summary: string;
  services: readonly Service[];
};

export const virtualCfo: ServiceTrack = {
  id: "virtual-cfo",
  eyebrow: "Track one",
  title: "Virtual CFO",
  summary:
    "Senior finance leadership for growing businesses that need a CFO's judgement, but not a full-time hire.",
  services: [
    {
      slug: "planning-and-budgeting",
      title: "Financial planning and budgeting",
      summary: "A realistic plan for the year ahead, and a way to track whether you are on it.",
      icon: "planning",
      points: [
        "Annual budgets and rolling forecasts",
        "Targets by product, plant or business unit",
        "Regular budget versus actual reviews",
      ],
    },
    {
      slug: "reporting-and-mis",
      title: "Management reporting (MIS)",
      summary: "Reports that owners actually read, and can make decisions from.",
      icon: "reporting",
      points: [
        "Monthly MIS pack with the few numbers that matter",
        "Profit and loss, balance sheet and cash view",
        "Commentary in plain language",
      ],
    },
    {
      slug: "cash-and-working-capital",
      title: "Cash flow and working capital",
      summary: "Keep cash predictable by managing receivables, payables and inventory together.",
      icon: "cash",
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
      icon: "costing",
      points: [
        "Product and process costing for manufacturers",
        "Pricing and margin analysis",
        "Cost-reduction opportunities worth pursuing",
      ],
    },
    {
      slug: "banking-and-funding",
      title: "Banking, funding and project reports",
      summary: "Be ready for lenders and investors, with numbers that hold up to scrutiny.",
      icon: "banking",
      points: [
        "Project reports and CMA data for bank loans",
        "Credit facility reviews and renewals",
        "Support through funding discussions",
      ],
    },
    {
      slug: "controls-and-governance",
      title: "Internal controls and governance",
      summary: "Sound processes and audit readiness, so compliance stops being a scramble.",
      icon: "controls",
      points: [
        "Review of financial processes and controls",
        "Coordination with auditors and advisers",
        "Calendar and checklists for statutory deadlines",
      ],
    },
  ],
};

export const caServices: ServiceTrack = {
  id: "ca-services",
  eyebrow: "Track two",
  title: "CA services",
  summary:
    "Tax, audit and compliance handled carefully and on time, for businesses and individuals.",
  services: [
    {
      slug: "income-tax",
      title: "Income tax",
      summary: "Returns, planning and notices for businesses and individuals.",
      icon: "incomeTax",
      points: [
        "Income tax returns for businesses and individuals",
        "Tax planning within the law",
        "Replies to notices and assessments",
      ],
    },
    {
      slug: "gst",
      title: "GST",
      summary: "Registration, regular returns and advice on how GST affects your business.",
      icon: "gst",
      points: [
        "GST registration and amendments",
        "Monthly, quarterly and annual returns",
        "Advisory and reconciliations",
      ],
    },
    {
      slug: "audit-and-assurance",
      title: "Audit and assurance",
      summary: "Independent checks that give owners, lenders and regulators confidence.",
      icon: "audit",
      points: ["Statutory audit", "Tax audit", "Internal audit"],
    },
    {
      slug: "company-and-roc",
      title: "Company and ROC compliance",
      summary: "Keep your company in good standing with the Registrar of Companies.",
      icon: "company",
      points: [
        "Company and LLP incorporation",
        "Annual ROC filings",
        "Board and statutory records",
      ],
    },
    {
      slug: "accounting-and-bookkeeping",
      title: "Accounting and bookkeeping",
      summary: "Clean, up-to-date books that every other service can rely on.",
      icon: "bookkeeping",
      points: [
        "Day-to-day bookkeeping",
        "Month-end closing and reconciliations",
        "Financial statements",
      ],
    },
    {
      slug: "certifications-and-advisory",
      title: "Certifications and advisory",
      summary: "Certificates and practical advice when a decision needs a CA's view.",
      icon: "certificate",
      points: [
        "Net worth and turnover certificates",
        "Certificates required by banks and authorities",
        "Advice on business and financial decisions",
      ],
    },
  ],
};

export const serviceTracks = [virtualCfo, caServices] as const;

/** Every service across both tracks. */
export const services: readonly Service[] = serviceTracks.flatMap((track) => track.services);

/** The few services shown on each track card on the home page. */
export const featuredServiceCount = 4;
