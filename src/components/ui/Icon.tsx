import {
  Award,
  BadgePercent,
  BadgeIndianRupee,
  ClipboardCheck,
  BookOpenCheck,
  Building2,
  Calculator,
  ChartColumn,
  Cpu,
  FileCheck,
  FileSearch,
  Landmark,
  PiggyBank,
  Scale,
  Ship,
  User,
  Users,
  Receipt,
  ShieldCheck,
  Target,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@content/services";

const icons: Record<IconName, LucideIcon> = {
  planning: Target,
  reporting: ChartColumn,
  cash: Wallet,
  costing: Calculator,
  banking: Landmark,
  valuation: Scale,
  controls: ShieldCheck,
  erp: Cpu,
  wealth: PiggyBank,
  incomeTax: Receipt,
  gst: BadgePercent,
  audit: FileSearch,
  company: Building2,
  secretarial: Users,
  bookkeeping: BookOpenCheck,
  individual: User,
  specialised: Award,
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
