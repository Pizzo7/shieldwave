"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Slides an element in once when it scrolls into view. `from` picks the side it comes from. */
export default function Reveal({ children, delay = 0, from = "up", className = "" }: { children: ReactNode; delay?: number; from?: "up" | "left" | "right"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-from={from} className={`reveal ${visible ? "vis" : ""} ${className}`} style={{ "--d": `${delay}s` } as CSSProperties}>
      {children}
    </div>
  );
}
