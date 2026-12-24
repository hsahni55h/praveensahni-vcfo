import {
  Award,
  BadgeIndianRupee,
  BadgePercent,
  BookOpenCheck,
  Building2,
  Calculator,
  ChartColumn,
  ClipboardCheck,
  Cpu,
  FileCheck,
  FileSearch,
  HandCoins,
  Landmark,
  Lightbulb,
  PiggyBank,
  Receipt,
  Scale,
  ShieldCheck,
  Ship,
  Target,
  TrendingUp,
  User,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@content/services";

const icons: Record<IconName, LucideIcon> = {
  planning: Target,
  reporting: ChartColumn,
  cash: Wallet,
  costing: Calculator,
  funding: HandCoins,
  banking: Landmark,
  advisory: Lightbulb,
  valuation: Scale,
  ipo: TrendingUp,
  wealth: PiggyBank,
  controls: ShieldCheck,
  erp: Cpu,
  incomeTax: Receipt,
  gst: BadgePercent,
  bookkeeping: BookOpenCheck,
  audit: FileSearch,
  company: Building2,
  secretarial: Users,
  specialised: Award,
  individual: User,
  subsidy: BadgeIndianRupee,
  export: Ship,
  stateClaims: FileCheck,
  epcg: ClipboardCheck,
};

/** Renders a content icon by name. Decorative: the text next to it carries the meaning. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden="true" className={className} strokeWidth={1.75} />;
}
