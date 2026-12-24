"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades page sections in as they scroll into view. Only sections that start below the
 * fold are hidden, and only once JavaScript runs, so content is never lost without it.
 * The styles live in globals.css and are skipped under prefers-reduced-motion.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // Without these APIs (old browsers, tests) the final values simply stay in place.
    if (typeof IntersectionObserver === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("#main section:not(section section)"),
    ).filter((section) => section.getBoundingClientRect().top > window.innerHeight * 0.9);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "shown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const section of sections) {
      section.dataset.reveal = "pending";
      observer.observe(section);
    }
    return () => {
      observer.disconnect();
      for (const section of sections) section.dataset.reveal = "shown";
    };
  }, [pathname]);

  return null;
}
