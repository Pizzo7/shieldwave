"use client";

import { useEffect, useState } from "react";
import { links } from "@/lib/content";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${solid || open ? "solid" : ""}`}>
      <div className="wrap">
        <a className="brand" href="#top">
          <img src="/images/logo-mark.png" alt="" />
          Shieldwave
        </a>
        <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <div className={`links ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
          <a className="btn" href="#contact">Get a free quote</a>
        </div>
      </div>
    </nav>
  );
}
