import { ChevronDown } from "lucide-react";
import type { Faq } from "@content/faq";

/** Accordion built on <details>, so it works without JavaScript and is keyboard accessible. */
export function FaqList({ items }: { items: readonly Faq[] }) {
  return (
    <div className="divide-line border-line divide-y rounded-2xl border bg-white">
      {items.map((item) => (
        <details key={item.question} className="group px-6 py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              aria-hidden="true"
              className="text-accent h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="text-muted pb-5 leading-relaxed">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
