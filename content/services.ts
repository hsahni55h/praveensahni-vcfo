/**
 * The six service areas. Each one becomes a card on the home and Services pages, a link in
 * the Services menu and footer, an option in the contact form and its own page at
 * /services/<slug>. Adding or editing an area is a change to this file only.
 * Copy: website copy v2, reviewed by Praveen.
 */

/** Icon names map to icons in src/components/ui/Icon.tsx. */
export type IconName = "cfo" | "growth" | "manufacturing" | "controls" | "compliance" | "digital";

export type ServiceGroup = {
  /** Anchor on the service area page. */
  id: string;
  title: string;
  points: readonly string[];
};

/** A short cycle shown as connected steps (used on the Digital Finance page). */
export type ServiceCycle = {
  title: string;
  steps: readonly string[];
};

export type ServiceArea = {
  /** URL segment: /services/<slug>. Changing it changes the page address. */
  slug: string;
  title: string;
  icon: IconName;
  tagline: string;
  /** One line for the cards on the home page and in the Services menu. */
  summary: string;
  intro: string;
  /** Three or four points for the card on the Services overview page. */
  keyPoints: readonly string[];
  groups: readonly ServiceGroup[];
  clientBenefit: string;
  /** Search and social-sharing summary for the area page (170 characters or fewer). */
  seoDescription: string;
  cycle?: ServiceCycle;
  /** Short note shown under the service groups. */
  note?: string;
};

export const serviceAreas: readonly ServiceArea[] = [
  {
    slug: "strategic-virtual-cfo",
    title: "Strategic Virtual CFO",
    icon: "cfo",
    tagline: "Financial discipline and better decisions.",
    summary:
      "Financial leadership, planning, MIS and a well-run finance team, without a full-time CFO.",
    intro: "Senior CFO-level leadership for your business, part-time and continuous.",
    keyPoints: [
      "Planning, budgets and forecasts",
      "Cash flow and working capital",
      "Financial MIS and management dashboards",
      "Finance team monitoring and development",
    ],
    groups: [
      {
        id: "financial-management",
        title: "Financial management",
        points: [
          "Financial planning, annual budgeting and periodic forecasting",
          "Cash-flow planning and monitoring",
          "Working capital management and optimisation",
          "Financial MIS and management dashboards",
          "Monthly performance reviews with management",
          "Financial risk assessment; strategic advice to promoters and directors",
        ],
      },
      {
        id: "finance-team",
        title: "Finance team monitoring and development",
        points: [
          "Review of routine work, entries and reconciliations (bank, receivables, payables)",
          "Allocation and monitoring of responsibilities and deliverables",
          "Standard operating procedures for the finance function",
          "Training on accounting, taxation and compliance processes",
          "Periodic review of team performance and pending work",
        ],
      },
    ],
    clientBenefit:
      "Better financial visibility, improved cash flow, controlled borrowing and a finance team that delivers on time.",
    seoDescription:
      "Part-time, continuous CFO-level leadership: planning, budgets, cash flow, working capital, MIS and a finance team that delivers on time.",
  },
  {
    slug: "business-growth-profitability",
    title: "Business Growth & Profitability",
    icon: "growth",
    tagline: "Improved profitability.",
    summary:
      "Product, customer and margin analysis that turns into a clear profit-improvement plan.",
    intro: "Practical recommendations, not just financial statements.",
    keyPoints: [
      "Product, customer and segment profitability",
      "Contribution and product-mix analysis",
      "Cost optimisation with owners and timelines",
      "Capital investment and ROI evaluation",
    ],
    groups: [
      {
        id: "profitability-advisory",
        title: "Profitability advisory",
        points: [
          "Analysis of revenue, margins and operating expenses",
          "Product-wise, customer-wise and segment-wise profitability",
          "Contribution and contribution-variance analysis",
          "Product-mix and sales-mix optimisation",
          "Identification of loss-making products and activities",
          "Cost optimisation, with action plans that set owners and timelines",
        ],
      },
      {
        id: "growth-investment",
        title: "Growth and investment decisions",
        points: [
          "Identification of growth opportunities and strategic business planning",
          "Evaluation of capital investments: project cost, feasibility, payback and ROI",
          "Cash-flow and funding impact of investments",
          "Post-investment review: actual versus projected returns",
          "Regular management review meetings",
        ],
      },
    ],
    clientBenefit: "Higher margins and clear, measurable action plans.",
    seoDescription:
      "Product, customer and margin analysis, cost optimisation and investment evaluation that turn into a clear, measurable profit-improvement plan.",
  },
  {
    slug: "manufacturing-cost-optimisation",
    title: "Manufacturing Excellence & Cost Optimisation",
    icon: "manufacturing",
    tagline: "Turning operational performance into financial results.",
    summary:
      "Better yield, less wastage and lower conversion cost, linking plant performance to financial results.",
    intro:
      "Built on 20+ years in manufacturing companies: textiles, paper, sugar, auto ancillary and FMCG.",
    keyPoints: [
      "Plant efficiency and capacity utilisation",
      "Material consumption, yield and variance analysis",
      "Standard versus actual cost",
      "Lower conversion cost and overheads",
    ],
    groups: [
      {
        id: "plant-performance",
        title: "Plant performance",
        points: [
          "Plant efficiency and production performance reviews",
          "Capacity and capacity-utilisation analysis",
          "Bottleneck and operational-inefficiency identification",
          "Productivity monitoring",
        ],
      },
      {
        id: "material-yield-cost",
        title: "Material, yield and cost",
        points: [
          "Raw material consumption, yield and variance analysis",
          "Identification of production losses, wastage and process losses",
          "Standard cost versus actual cost analysis",
          "Review of material procurement and consumption",
          "Reduction of conversion costs and manufacturing overheads",
        ],
      },
    ],
    clientBenefit:
      "Better yield, less wastage, lower manufacturing cost and improved contribution margins.",
    seoDescription:
      "Plant performance, material yield and variance analysis, and lower conversion cost, linking manufacturing performance to financial results.",
  },
  {
    slug: "internal-audit-controls",
    title: "Internal Audit & Controls",
    icon: "controls",
    tagline: "Transparency and accountability.",
    summary: "Stronger processes, accountability and protection against financial leakage.",
    intro: "Controls that protect the business without slowing it down.",
    keyPoints: [
      "Internal control systems and procedures",
      "Purchase, sales, inventory and payment controls",
      "Internal and process audits",
      "Fraud-risk and leakage identification",
    ],
    groups: [
      {
        id: "internal-control-systems",
        title: "Internal control systems",
        points: [
          "Development and review of internal control systems and procedures",
          "Purchase, sales, inventory and payment process controls",
          "Inventory and stock control systems",
          "Delegation of authority and approval mechanisms",
        ],
      },
      {
        id: "internal-audit",
        title: "Internal audit",
        points: [
          "Internal and process audits; verification of transactions and documents",
          "Fraud-risk and financial-leakage identification",
          "Corrective-action monitoring",
          "Periodic internal control reports to management",
        ],
      },
    ],
    clientBenefit:
      "Fewer errors, better accountability and lower risk of financial irregularities.",
    seoDescription:
      "Internal control systems, process controls and internal audits that improve accountability and protect the business against financial leakage.",
  },
  {
    slug: "tax-compliance-funding-forex",
    title: "Tax, Compliance, Funding & Forex",
    icon: "compliance",
    tagline: "Financial and regulatory support.",
    summary:
      "Compliance you can rely on, funding when you need it, and control over forex and trade costs.",
    intro: "Compliance, funding and international trade, handled with one set of numbers.",
    keyPoints: [
      "GST, TDS, income tax and ROC compliance",
      "Bank finance, CMA data and debt syndication",
      "Forex exposure, import and export",
      "Government subsidies and incentives",
    ],
    groups: [
      {
        id: "accounts-tax-compliance",
        title: "Accounts, taxation and compliance",
        points: [
          "Accounting system review; finalisation of accounts",
          "GST compliance, returns and advisory",
          "TDS compliance and returns",
          "Income-tax planning and compliance, including individual returns",
          "Companies Act, ROC and secretarial compliance; business registration",
          "Statutory and tax audit coordination",
          "Labour law compliance coordination",
          "Compliance calendar and management alerts",
        ],
      },
      {
        id: "funding",
        title: "Funding and debt syndication",
        points: [
          "Assessment of funding needs; financial projections and CMA data",
          "Bank finance, working capital and term-loan proposals",
          "Debt syndication and lender coordination",
          "Financial restructuring; review of interest cost and borrowing structure",
          "Monitoring of banking facilities and utilisation",
        ],
      },
      {
        id: "forex",
        title: "Forex, import and export",
        points: [
          "Forex exposure assessment and risk management",
          "Foreign currency receivable and payable monitoring; impact of exchange fluctuations",
          "Import landed cost and export profitability analysis",
          "Trade finance and banking advisory",
          "Foreign trade regulations and documentation",
        ],
      },
      {
        id: "subsidies",
        title: "Government subsidies and incentives",
        points: [
          "Central and state capital and interest subsidies (e.g. TUFS, state industrial policies)",
          "Export incentives such as duty drawback",
          "Road tax and other state incentive claims",
          "EPCG licence compliance and export-obligation tracking",
        ],
      },
    ],
    clientBenefit:
      "Timely compliance, the right funding at the right cost, controlled forex exposure and every eligible incentive claimed.",
    seoDescription:
      "GST, TDS, income tax and ROC compliance, bank funding and debt syndication, forex and trade, and government subsidies and incentives.",
  },
  {
    slug: "digital-finance-ai-mis",
    title: "Digital Finance, Automation & AI-enabled MIS",
    icon: "digital",
    tagline: "Right information. Right time. Right decisions.",
    summary: "The right information, at the right time, for the right decisions.",
    intro:
      "We help you use your existing ERP, accounting software and business data to produce meaningful management information through automation, digital reporting and AI-assisted analysis.",
    keyPoints: [
      "Automated financial and operational MIS",
      "AI-assisted analysis and exception alerts",
      "Better use of existing ERP systems",
      "Data validation and reconciliation checks",
    ],
    groups: [
      {
        id: "automated-reporting",
        title: "Automated reporting",
        points: [
          "Automation of routine financial and operational MIS",
          "Standard reporting formats, dashboards and schedules",
          "Less manual compilation and repetitive work",
        ],
      },
      {
        id: "ai-analytics",
        title: "AI-enabled analytics",
        points: [
          "AI-assisted analysis of financial and operational data",
          "Detection of unusual trends, variances and risk areas",
          "Management summaries and analytical reports",
        ],
      },
      {
        id: "erp-utilisation",
        title: "ERP and system utilisation",
        points: [
          "Getting the most out of existing ERP and accounting systems",
          "Better data capture, report formats and information flow across finance, purchase, sales, inventory and production",
        ],
      },
      {
        id: "exception-reporting",
        title: "Performance monitoring and exception reporting",
        points: [
          "Sales and collections, ageing, inventory movement, material variance, contribution, budget vs actual, cash flow",
          "Exception reports and early-warning indicators",
          "Tracking of pending corrective actions",
        ],
      },
      {
        id: "accuracy-control",
        title: "Accuracy and control",
        points: [
          "Data validation and reconciliation checks",
          "Fewer manual errors and less duplication",
        ],
      },
    ],
    cycle: {
      title: "From business data to business growth",
      steps: ["Capture", "Automate", "Analyse", "Alert", "Act"],
    },
    note: "AI is used as a tool to support analysis, always with data validation, confidentiality safeguards and human review.",
    clientBenefit: "Faster, more accurate information and timely corrective action.",
    seoDescription:
      "Automated MIS, AI-assisted analysis and exception alerts from your existing ERP and accounting data, with validation and human review.",
  },
];

export const serviceAreaHref = (area: Pick<ServiceArea, "slug">) => `/services/${area.slug}`;

export const findServiceArea = (slug: string) => serviceAreas.find((area) => area.slug === slug);

/** The area after this one, wrapping round to the first, for the "next service" link. */
export const nextServiceArea = (area: ServiceArea): ServiceArea => {
  const index = serviceAreas.indexOf(area);
  return serviceAreas[(index + 1) % serviceAreas.length];
};
