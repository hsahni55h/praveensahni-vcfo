import type { Metadata } from "next";
import { legalPages } from "@content/legal";
import { LegalPageView } from "@/components/sections/LegalPageView";

const page = legalPages.terms;

export const metadata: Metadata = { title: page.title, description: page.intro };

export default function TermsPage() {
  return <LegalPageView page={page} />;
}
