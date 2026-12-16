"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Card with depth: it tilts towards the mouse and lifts. Children can use the
 * classes z1, z2 and z3 to float above the surface.
 * Mouse only: touch screens and "reduce motion" get a plain card.
 */
export default function TiltCard({ children, className = "", strength = 7, lift = 6 }: { children: ReactNode; className?: string; strength?: number; lift?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  function move(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.classList.add("moving");
    el.style.transform = `translateY(${-lift}px) rotateX(${-y * strength * 2}deg) rotateY(${x * strength * 2}deg)`;
  }
  function leave() {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("moving");
    el.style.transform = "";
  }

  return (
    <div className="tilt-wrap">
      <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
        {children}
      </div>
    </div>
  );
}
