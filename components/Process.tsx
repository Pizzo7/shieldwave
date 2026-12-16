"use client";

import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

/**
 * Four steps joined by a line. As you scroll, the blue line fills towards each
 * step and its circle turns solid. Wide screens: a row. Phones: a column.
 * "Reduce motion": everything shows filled.
 */
export default function Process() {
  const list = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReached(steps.length);
      return;
    }
    const update = () => {
      const items = list.current?.querySelectorAll<HTMLElement>(".circle");
      if (!items) return;
      let n = 0;
      items.forEach((c) => {
        if (c.getBoundingClientRect().top < window.innerHeight * 0.78) n++;
      });
      setReached(n);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="process" className="soft">
      <div className="wrap">
        <SectionHead tag="HOW IT WORKS" title="Four simple steps" />
        <ol ref={list} className="process">
          {steps.map((s, i) => (
            <li key={s.title} className={i + 1 < reached ? "seg-on" : ""}>
              <Reveal delay={i * 0.1} className="step">
                <span className={`circle ${i < reached ? "on" : ""}`}>0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
