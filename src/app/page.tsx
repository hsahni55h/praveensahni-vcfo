import { siteConfig } from "@content/site";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">{siteConfig.name}</h1>
      <p className="text-foreground/70 text-lg">{siteConfig.tagline} Website coming soon.</p>
    </main>
  );
}
