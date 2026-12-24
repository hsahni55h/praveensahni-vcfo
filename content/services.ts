/**
 * The practice has three service groups. Virtual CFO leads; CA & compliance and
 * government subsidies sit alongside it.
 * DRAFT services, written from Praveen's background. Review and confirm each with him.
 */

/** Icon names map to icons in src/components/ui/Icon.tsx. */
export type IconName =
  | "planning"
  | "reporting"
  | "cash"
  | "costing"
  | "banking"
  | "valuation"
  | "controls"
  | "erp"
  | "wealth"
  | "incomeTax"
  | "gst"
  | "audit"
  | "company"
  | "secretarial"
  | "bookkeeping"
  | "individual"
  | "specialised"
  | "subsidy"
  | "export"
  | "stateClaims"
  | "epcg";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  points: readonly string[];
  icon: IconName;
};

export type ServiceTrack = {
  id: "virtual-cfo" | "ca-services" | "subsidies";
  /** Short label for navigation and jump links. */
  label: string;
  eyebrow: string;
  title: string;
  summary: string;
  services: readonly Service[];
};

// DRAFT copy.
export const virtualCfo: ServiceTrack = {
  id: "virtual-cfo",
  label: "Virtual CFO",
  eyebrow: "Virtual CFO & advisory",
  title: "Virtual CFO & advisory",
  summary: "Senior finance leadership for growing businesses, without the cost of a full-time CFO.",
  services: [
    {
      slug: "financial-planning",
      title: "Financial planning & budgeting",
      summary: "A realistic plan for the year ahead, and a way to track it.",
      points: ["Annual budgets and forecasts", "Variance reviews", "Board-ready plans"],
      icon: "planning",
    },
    {
      slug: "mis-reporting",
      title: "MIS & reporting",
      summary: "Monthly numbers that are on time and easy to act on.",
      points: ["Monthly MIS packs", "KPI dashboards", "Faster month and quarter close"],
      icon: "reporting",
    },
    {
      slug: "cash-flow",
      title: "Cash flow & working capital",
      summary: "Know where cash is going and free up what is stuck.",
      points: ["Cash flow forecasts", "Receivables and inventory review", "Shorter cash cycle"],
      icon: "cash",
    },
    {
      slug: "costing",
      title: "Costing & margins",
      summary: "Understand what each product and customer really earns.",
      points: ["Product and plant costing", "Margin analysis", "Fixed-cost reduction"],
      icon: "costing",
    },
    {
      slug: "treasury-funding",
      title: "Treasury, banking & project finance",
      summary: "Loans, funding and banking relationships, handled with care.",
      points: [
        "Project and term loans, CMA data",
        "Debt syndication and rating agencies",
        "Interest cost and forex hedging",
      ],
      icon: "banking",
    },
    {
      slug: "ipo-valuation",
      title: "IPO readiness, valuation & due diligence",
      summary: "Get ready for investors, lenders or a transaction.",
      points: ["IPO and PE readiness", "Business valuation support", "Financial due diligence"],
      icon: "valuation",
    },
    {
      slug: "controls-governance",
      title: "Internal controls & governance",
      summary: "Controls and reporting that stand up to auditors and boards.",
      points: [
        "ICFR design and testing",
        "Board and audit committee reporting",
        "Ind AS reporting",
      ],
      icon: "controls",
    },
    {
      slug: "erp-process",
      title: "ERP & finance process improvement",
      summary: "Cleaner processes and systems so the numbers come faster.",
      points: ["SAP and INFOR experience", "MIS automation", "Process clean-up"],
      icon: "erp",
    },
    {
      slug: "investment-advisory",
      title: "Investment & wealth advisory",
      summary: "Sensible guidance on investing surplus funds.",
      points: ["Treasury investment policy", "Surplus fund planning"],
      icon: "wealth",
    },
  ],
};

// DRAFT copy.
export const caServices: ServiceTrack = {
  id: "ca-services",
  label: "CA & compliance",
  eyebrow: "CA & compliance services",
  title: "CA & compliance services",
  summary: "Tax, audit and compliance work done carefully and on time.",
  services: [
    {
      slug: "taxation",
      title: "Taxation",
      summary: "Income tax planning, returns and assessments.",
      points: ["Business income tax", "Transfer pricing", "Assessments and notices"],
      icon: "incomeTax",
    },
    {
      slug: "gst",
      title: "GST",
      summary: "Registration, returns and advice that keep you compliant.",
      points: ["Registration and returns", "GST advisory and credits", "GST audits"],
      icon: "gst",
    },
    {
      slug: "audit-assurance",
      title: "Audit & assurance",
      summary: "Independent checks that give you and your lenders confidence.",
      points: ["Statutory audit", "Tax audit", "Internal audit"],
      icon: "audit",
    },
    {
      slug: "company-compliance",
      title: "Business registration & ROC compliance",
      summary: "Set up the right entity and keep its filings up to date.",
      points: ["Company and LLP incorporation", "ROC annual filings", "Regulatory compliance"],
      icon: "company",
    },
    {
      slug: "secretarial",
      title: "Corporate & secretarial support",
      summary: "Board processes and records kept in order.",
      points: ["Board and AGM support", "Statutory registers", "SEBI LODR support"],
      icon: "secretarial",
    },
    {
      slug: "bookkeeping",
      title: "Accounting & bookkeeping",
      summary: "Accurate books, so everything else is easier.",
      points: ["Monthly bookkeeping", "Reconciliations", "Year-end accounts"],
      icon: "bookkeeping",
    },
    {
      slug: "individuals",
      title: "Services for individuals",
      summary: "Personal tax made simple.",
      points: ["Income tax returns (ITR)", "Personal tax planning", "Notices and refunds"],
      icon: "individual",
    },
    {
      slug: "specialised",
      title: "Specialised services",
      summary: "Certifications and advice for specific needs.",
      points: ["CA certificates", "Net worth and turnover certificates", "One-off advisory"],
      icon: "specialised",
    },
  ],
};

// DRAFT copy.
export const subsidies: ServiceTrack = {
  id: "subsidies",
  label: "Subsidies & incentives",
  eyebrow: "Government subsidies & incentives",
  title: "Government subsidies & incentives",
  summary: "Claim the central and state benefits your business is entitled to, and keep them.",
  services: [
    {
      slug: "capital-subsidies",
      title: "Capital & interest subsidies",
      summary: "Central and state schemes that lower the cost of investment.",
      points: ["TUFS claims", "State industrial policy incentives", "Interest subsidy claims"],
      icon: "subsidy",
    },
    {
      slug: "export-incentives",
      title: "Export incentives",
      summary: "Recover the benefits available on exports.",
      points: ["Duty drawback", "Export benefit claims"],
      icon: "export",
    },
    {
      slug: "state-claims",
      title: "Road tax & state incentive claims",
      summary: "Follow-through on state claims until they are paid.",
      points: ["Road tax and other state claims", "Documentation and follow-up"],
      icon: "stateClaims",
    },
    {
      slug: "epcg",
      title: "EPCG licence compliance",
      summary: "Stay on track with export obligations.",
      points: ["EPCG licence compliance", "Export obligation tracking"],
      icon: "epcg",
    },
  ],
};

export const serviceTracks = [virtualCfo, caServices, subsidies] as const;

/** Every service across all tracks. */
export const services: readonly Service[] = serviceTracks.flatMap((track) => track.services);

/** The few services shown on each track card on the home page. */
export const featuredServiceCount = 4;
