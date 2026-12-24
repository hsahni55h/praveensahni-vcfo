"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const keyframes: Keyframe[] = [
  { opacity: 0, transform: "translateY(24px)" },
  { opacity: 1, transform: "none" },
];

/**
 * Fades page sections in as they scroll into view. It uses the Web Animations API rather
 * than attributes or classes, so the server-rendered HTML is never changed (no hydration
 * mismatch) and content stays visible without JavaScript or with reduced motion.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      typeof window.matchMedia !== "function" ||
      typeof Element.prototype.animate !== "function"
    ) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations = new Map<Element, Animation>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          animations.get(entry.target)?.play();
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    // Only sections that start below the fold; anything already on screen stays put.
    const sections = document.querySelectorAll<HTMLElement>("#main section:not(section section)");
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.9) continue;
      const animation = section.animate(keyframes, {
        duration: 700,
        easing: "ease-out",
        fill: "backwards",
      });
      animation.pause();
      animations.set(section, animation);
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
      for (const animation of animations.values()) animation.cancel();
    };
  }, [pathname]);

  return null;
}
