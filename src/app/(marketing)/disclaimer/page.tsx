import type { Metadata } from "next";
import { legalPages } from "@content/legal";
import { pageMetadata } from "@/lib/metadata";
import { LegalPageView } from "@/components/sections/LegalPageView";

const page = legalPages.disclaimer;

export const metadata: Metadata = pageMetadata({
  path: "/disclaimer",
  title: page.title,
  description: page.intro,
});

export default function DisclaimerPage() {
  return <LegalPageView page={page} />;
}
