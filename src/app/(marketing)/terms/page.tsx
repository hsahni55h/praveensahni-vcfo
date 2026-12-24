import type { Metadata } from "next";
import { legalPages } from "@content/legal";
import { pageMetadata } from "@/lib/metadata";
import { LegalPageView } from "@/components/sections/LegalPageView";

const page = legalPages.terms;

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: page.title,
  description: page.intro,
});

export default function TermsPage() {
  return <LegalPageView page={page} />;
}
