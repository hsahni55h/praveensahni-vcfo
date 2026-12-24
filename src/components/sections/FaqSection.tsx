import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Faq } from "@content/faq";
import { Container } from "@/components/layout/Container";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = {
  id?: string;
  eyebrow: string;
  title: string;
  items: readonly Faq[];
  more?: { label: string; href: string };
  className?: string;
};

export function FaqSection({ id, eyebrow, title, items, more, className }: Props) {
  return (
    <section id={id} className={className ?? "py-20 sm:py-24"}>
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow={eyebrow} title={title} />
          {more ? (
            <Link
              href={more.href}
              className="text-accent hover:text-ink mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
            >
              {more.label}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
        <div className="lg:col-span-8">
          <FaqList items={items} />
        </div>
      </Container>
    </section>
  );
}
