import type { LegalPage } from "@content/legal";
import { legalDraftNotice } from "@content/legal";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/sections/PageHeader";

export function LegalPageView({ page }: { page: LegalPage }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={page.title} intro={page.intro}>
        <p className="mt-6 inline-flex rounded-xl border border-dashed border-amber-400 bg-amber-50 px-4 py-2 text-sm text-amber-900">
          {legalDraftNotice}
        </p>
      </PageHeader>
      <section className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl space-y-10">
            {page.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl font-semibold">{section.heading}</h2>
                <p className="text-muted mt-3 text-lg leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
