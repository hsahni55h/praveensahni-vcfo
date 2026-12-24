import type { Metadata, Viewport } from "next";
import { siteConfig } from "@content/site";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { env } from "@/config/env";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  robots: env.ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    type: "website",
  },
};

// Lets the layout use the full screen on notched phones; safe-area insets pad it back.
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#0b2545",
};

// The shell lives here (not in the (marketing) group) so the 404 page gets it too.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="bg-brand sr-only rounded-full px-4 py-2 text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <MobileActionBar />
        <RevealOnScroll />
      </body>
    </html>
  );
}
