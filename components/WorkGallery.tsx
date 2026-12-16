"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { showcase, workCategories } from "@/lib/content";
import Icon from "./Icon";
import TiltCard from "./TiltCard";

/** Filterable grid of work. Click a card to see it large; arrows and the keyboard move between pictures. */
export default function WorkGallery() {
  const [cat, setCat] = useState<(typeof workCategories)[number]>("All");
  const [openAt, setOpenAt] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const items = showcase.filter((p) => cat === "All" || p.category === cat);

  const step = useCallback((d: number) => setOpenAt((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);
  const close = useCallback(() => { setOpenAt(null); opener.current?.focus(); }, []);

  useEffect(() => {
    if (openAt === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [openAt, close, step]);

  const current = openAt === null ? null : items[openAt];

  return (
    <section>
      <div className="wrap">
        <div className="tabs" role="tablist" aria-label="Filter work by type">
          {workCategories.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="gallery">
          {items.map((p, i) => (
            <div key={p.title} className="g-item" style={{ ["--d" as string]: `${(i % 6) * 60}ms` }}>
              <TiltCard className="g-card" strength={4} lift={4}>
                <button type="button" className="g-open" aria-label={`View ${p.title} large`} onClick={(e) => { opener.current = e.currentTarget; setOpenAt(i); }}>
                  <Image src={p.image} alt={p.title} width={1600} height={1000} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px" priority={i < 3} style={{ height: "100%", width: "100%" }} />
                </button>
                <span className="g-cat z3">{p.category}</span>
                <div className="g-cap z2">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
        <p className="note" style={{ textAlign: "center", marginTop: 22 }}>Photos are for illustration. Pictures of our own installations will be added here.</p>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={close}>
          <figure onClick={(e) => e.stopPropagation()}>
            <Image src={current.image} alt={current.title} width={1600} height={1000} sizes="90vw" priority />
            <figcaption><strong>{current.title}</strong><span>{current.text}</span><em>{(openAt ?? 0) + 1} / {items.length}</em></figcaption>
          </figure>
          <button type="button" className="lb-x" onClick={close} aria-label="Close picture"><Icon name="close" size={22} /></button>
          {items.length > 1 && (
            <>
              <button type="button" className="lb-nav prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous picture"><span style={{ display: "inline-flex", transform: "rotate(180deg)" }}><Icon name="chevron" size={24} /></span></button>
              <button type="button" className="lb-nav next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next picture"><Icon name="chevron" size={24} /></button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
