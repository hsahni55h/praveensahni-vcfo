import type { Metadata } from "next";
import { legalPages } from "@content/legal";
import { pageMetadata } from "@/lib/metadata";
import { LegalPageView } from "@/components/sections/LegalPageView";

const page = legalPages.privacy;

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: page.title,
  description: page.intro,
});

export default function PrivacyPage() {
  return <LegalPageView page={page} />;
}
