import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Top band for inner pages: eyebrow, h1 and intro, with optional extra content. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="from-surface border-line to-paper border-b bg-gradient-to-b">
      <Container className="py-16 sm:py-20">
        <SectionHeading
          as="h1"
          eyebrow={eyebrow}
          title={title}
          description={intro}
          className="max-w-3xl"
        />
        {children}
      </Container>
    </section>
  );
}
