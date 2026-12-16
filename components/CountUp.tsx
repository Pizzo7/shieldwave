"use client";

import { useEffect, useRef } from "react";

/** The number is in the server HTML, then counts up from 0 the first time it is seen. Text values simply show. */
export default function CountUp({ value, suffix = "" }: { value: number | string; suffix?: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current;
    const out = num.current;
    if (!el || !out || typeof value !== "number" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const duration = Math.min(1600, 600 + value * 80);
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        out.textContent = String(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={box}>
      <span ref={num}>{value}</span>
      {suffix}
    </span>
  );
}
