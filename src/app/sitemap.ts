import type { MetadataRoute } from "next";
import { siteConfig } from "@content/site";
import { env } from "@/config/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  return siteConfig.routes.map((route) => ({
    url: `${base}${route === "/" ? "" : route}`,
  }));
}
