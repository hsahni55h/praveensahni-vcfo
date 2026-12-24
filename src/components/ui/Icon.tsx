import {
  Award,
  BadgePercent,
  BookOpenCheck,
  Building2,
  Calculator,
  ChartColumn,
  FileSearch,
  Landmark,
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
  controls: ShieldCheck,
  incomeTax: Receipt,
  gst: BadgePercent,
  audit: FileSearch,
  company: Building2,
  bookkeeping: BookOpenCheck,
  certificate: Award,
};

/** Renders a content icon by name. Decorative: the text next to it carries the meaning. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden="true" className={className} strokeWidth={1.75} />;
}
