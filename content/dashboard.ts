/**
 * The sample management dashboard on the home page.
 * Every figure here is made up for illustration; the label below must stay visible.
 */

export const dashboardLabel = "Illustrative example. Figures are not real client data.";

export const dashboardPeriod = "Sample month: monthly performance view";

/** "good", "watch" or "neutral": shown as a small status chip and colour. */
export type TileStatus = "good" | "watch" | "neutral";

export type TileVisual =
  /** A bar filled to `value` percent, with an optional target marker. */
  | { kind: "progress"; value: number; target?: number }
  /** A small trend line; the values are plotted left to right. */
  | { kind: "trend"; values: readonly number[] }
  /** Stacked bars, e.g. ageing buckets; shares in each row add up to 100. */
  | {
      kind: "stacked";
      buckets: readonly string[];
      rows: readonly { label: string; shares: readonly number[] }[];
    }
  /** A short checklist with a done/pending state per line. */
  | { kind: "checklist"; items: readonly { label: string; done: boolean; note: string }[] };

export type DashboardTile = {
  title: string;
  value: string;
  detail: string;
  status: TileStatus;
  statusLabel: string;
  visual: TileVisual;
};

export const dashboardTiles: readonly DashboardTile[] = [
  {
    title: "Sales vs budget",
    value: "₹12.4 Cr",
    detail: "Budget ₹13.0 Cr · 95% achieved",
    status: "watch",
    statusLabel: "5% below budget",
    visual: { kind: "progress", value: 95, target: 100 },
  },
  {
    title: "Gross contribution",
    value: "31.8%",
    detail: "Up 1.2 points on last month",
    status: "good",
    statusLabel: "Improving",
    visual: { kind: "trend", values: [28.9, 29.6, 29.2, 30.1, 30.6, 31.8] },
  },
  {
    title: "Material consumption variance",
    value: "+2.1%",
    detail: "₹18.6 lakh above standard cost",
    status: "watch",
    statusLabel: "Adverse",
    visual: { kind: "trend", values: [0.8, 1.1, 0.6, 1.4, 1.7, 2.1] },
  },
  {
    title: "Production yield",
    value: "93.4%",
    detail: "Target 95%",
    status: "watch",
    statusLabel: "1.6 points below target",
    visual: { kind: "progress", value: 93.4, target: 95 },
  },
  {
    title: "Working capital",
    value: "62 days",
    detail: "Cycle down 4 days on last quarter",
    status: "good",
    statusLabel: "Improving",
    visual: { kind: "trend", values: [71, 69, 68, 66, 64, 62] },
  },
  {
    title: "Receivables & payables ageing",
    value: "15% over 60 days",
    detail: "Share of receivables",
    status: "neutral",
    statusLabel: "Stable",
    visual: {
      kind: "stacked",
      buckets: ["0–30 days", "31–60 days", "61–90 days", "90+ days"],
      rows: [
        { label: "Receivables", shares: [58, 27, 10, 5] },
        { label: "Payables", shares: [64, 24, 9, 3] },
      ],
    },
  },
  {
    title: "Cash-flow position",
    value: "₹3.2 Cr",
    detail: "Inflow ₹9.8 Cr · Outflow ₹9.1 Cr",
    status: "good",
    statusLabel: "Net positive",
    visual: { kind: "trend", values: [2.1, 2.4, 2.2, 2.6, 2.5, 3.2] },
  },
  {
    title: "Compliance status",
    value: "3 of 4 filed",
    detail: "This month's returns",
    status: "neutral",
    statusLabel: "1 due",
    visual: {
      kind: "checklist",
      items: [
        { label: "GST returns", done: true, note: "Filed" },
        { label: "TDS returns", done: true, note: "Filed" },
        { label: "Advance tax", done: true, note: "Paid" },
        { label: "ROC filing", done: false, note: "Due in 6 days" },
      ],
    },
  },
];
