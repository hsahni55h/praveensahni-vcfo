import {
  ChartNoAxesCombined,
  Cpu,
  Factory,
  Landmark,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@content/services";

const icons: Record<IconName, LucideIcon> = {
  cfo: Target,
  growth: ChartNoAxesCombined,
  manufacturing: Factory,
  controls: ShieldCheck,
  compliance: Landmark,
  digital: Cpu,
};

/** Renders a content icon by name. Decorative: the text next to it carries the meaning. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden="true" className={className} strokeWidth={1.75} />;
}
