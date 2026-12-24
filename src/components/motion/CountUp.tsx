"use client";

import { useEffect, useRef } from "react";

const DURATION_MS = 1400;

/**
 * Counts a whole number up when it scrolls into view. The final value is rendered on the
 * server and kept for screen readers, so nothing depends on the animation running.
 * A trailing "+" is kept (e.g. "100+"). Other non-numeric values are shown as they are.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = /^(\d+)(\+?)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    const el = ref.current;
    if (target === null || !el) return;
    // Without these APIs (old browsers, tests) the final values simply stay in place.
    if (typeof IntersectionObserver === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Years count up over a short range rather than from zero.
    const start = target >= 1000 ? target - 40 : 0;
    let frame = 0;
    const run = () => {
      const began = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - began) / DURATION_MS, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(start + (target - start) * eased)}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    el.textContent = `${start}${suffix}`;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [target, suffix, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
    </>
  );
}
