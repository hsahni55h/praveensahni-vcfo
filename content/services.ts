/**
 * The practice has two tracks: Virtual CFO & Advisory (leads) and CA & Compliance Services.
 * Each track is grouped into categories, and each category holds a few services.
 * DRAFT: grouping and copy are written from Praveen's background and still to be confirmed with him.
 */

/** Icon names map to icons in src/components/ui/Icon.tsx. */
export type IconName =
  | "advisory"
  | "audit"
  | "banking"
  | "bookkeeping"
  | "cash"
  | "company"
  | "controls"
  | "costing"
  | "epcg"
  | "erp"
  | "export"
  | "funding"
  | "gst"
  | "incomeTax"
  | "individual"
  | "ipo"
  | "planning"
  | "reporting"
  | "secretarial"
  | "specialised"
  | "stateClaims"
  | "subsidy"
  | "valuation"
  | "wealth";

export type Service = {
  /** Anchor on the Services page, so each service can be linked directly. */
  slug: string;
  title: string;
  summary: string;
  points: readonly string[];
  icon: IconName;
};

export type ServiceCategory = {
  /** Anchor on the Services page. */
  id: string;
  title: string;
  summary: string;
  services: readonly Service[];
};

export type ServiceTrack = {
  id: "virtual-cfo" | "ca-services";
  eyebrow: string;
  title: string;
  summary: string;
  categories: readonly ServiceCategory[];
};

// DRAFT copy.
export const virtualCfo: ServiceTrack = {
  id: "virtual-cfo",
  eyebrow: "Track one",
  title: "Virtual CFO & Advisory",
  summary: "Senior finance leadership for growing businesses, without the cost of a full-time CFO.",
  categories: [
    {
      id: "cfo-services",
      title: "CFO services",
      summary: "Know where the business is heading, and keep cash moving.",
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
      ],
    },
    {
      id: "funding-treasury",
      title: "Funding & treasury",
      summary: "Raise money on good terms and manage it well.",
      services: [
        {
          slug: "loan-funding",
          title: "Loan & funding assistance",
          summary: "Project finance and loans, from the first report to sanction.",
          points: [
            "Project reports and CMA data",
            "Term loans and working capital limits",
            "Debt syndication and rating agencies",
          ],
          icon: "funding",
        },
        {
          slug: "treasury-banking",
          title: "Treasury & banking",
          summary: "Banking relationships and borrowing costs, actively managed.",
          points: ["Bank relationships and limits", "Interest cost reduction", "Forex hedging"],
          icon: "banking",
        },
      ],
    },
    {
      id: "strategic-advisory",
      title: "Strategic advisory",
      summary: "Senior advice for big decisions and transactions.",
      services: [
        {
          slug: "financial-advisory",
          title: "Financial advisory",
          summary: "A senior view on the decisions that shape your business.",
          points: [
            "Business and expansion plans",
            "Capex and investment decisions",
            "Profit improvement",
          ],
          icon: "advisory",
        },
        {
          slug: "valuation-due-diligence",
          title: "Business valuation & due diligence",
          summary: "Know what a business is worth before you buy, sell or raise.",
          points: ["Valuation support", "Financial due diligence", "M&A support"],
          icon: "valuation",
        },
        {
          slug: "ipo-readiness",
          title: "IPO readiness",
          summary: "Get your finance function ready for public markets.",
          points: [
            "IPO and PE readiness reviews",
            "Ind AS and reporting readiness",
            "Investor presentations",
          ],
          icon: "ipo",
        },
        {
          slug: "investment-advisory",
          title: "Investment & wealth advisory",
          summary: "Sensible guidance on investing surplus funds.",
          points: ["Treasury investment policy", "Surplus fund planning"],
          icon: "wealth",
        },
      ],
    },
    {
      id: "governance-systems",
      title: "Governance & systems",
      summary: "Controls and systems that stand up to auditors and boards.",
      services: [
        {
          slug: "controls-governance",
          title: "Internal controls & board reporting",
          summary: "Controls and reporting that stand up to scrutiny.",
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
      ],
    },
  ],
};

// DRAFT copy.
export const caServices: ServiceTrack = {
  id: "ca-services",
  eyebrow: "Track two",
  title: "CA & Compliance Services",
  summary: "Tax, audit, compliance and government incentive work, done carefully and on time.",
  categories: [
    {
      id: "core-services",
      title: "Core services",
      summary: "Tax, GST, accounting and audit done carefully and on time.",
      services: [
        {
          slug: "taxation",
          title: "Taxation",
          summary: "Income tax planning, returns and assessments.",
          points: ["Business income tax and TDS", "Transfer pricing", "Assessments and notices"],
          icon: "incomeTax",
        },
        {
          slug: "gst",
          title: "GST",
          summary: "Registration, returns and advice that keep you compliant.",
          points: ["Registration and returns", "Input credits and advisory", "GST audits"],
          icon: "gst",
        },
        {
          slug: "bookkeeping",
          title: "Accounting & bookkeeping",
          summary: "Accurate books, so everything else is easier.",
          points: ["Monthly bookkeeping", "Reconciliations", "Year-end accounts"],
          icon: "bookkeeping",
        },
        {
          slug: "audit-assurance",
          title: "Audit & assurance",
          summary: "Independent checks that give you and your lenders confidence.",
          points: ["Statutory audit", "Tax audit", "Internal audit"],
          icon: "audit",
        },
      ],
    },
    {
      id: "compliance",
      title: "Compliance",
      summary: "Registrations, filings and records kept in order.",
      services: [
        {
          slug: "business-registration",
          title: "Business registration & compliance",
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
          slug: "specialised",
          title: "Specialised services",
          summary: "Certificates and help with specific needs.",
          points: [
            "CA certificates for banks and authorities",
            "Net worth and turnover certificates",
            "One-off advisory",
          ],
          icon: "specialised",
        },
        {
          slug: "individuals",
          title: "Services for individuals",
          summary: "Personal tax made simple.",
          points: ["Income tax returns (ITR)", "Personal tax planning", "Notices and refunds"],
          icon: "individual",
        },
      ],
    },
    {
      id: "subsidies",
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
    },
  ],
};

export const serviceTracks = [virtualCfo, caServices] as const;

/** Every service in a track, across its categories. */
export const trackServices = (track: ServiceTrack): readonly Service[] =>
  track.categories.flatMap((category) => category.services);

/** Every service across both tracks. */
export const services: readonly Service[] = serviceTracks.flatMap(trackServices);
