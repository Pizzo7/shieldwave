"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { links } from "@/lib/content";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${solid || open ? "solid" : ""}`}>
      <div className="wrap">
        <Link className="brand" href="/">
          <Image src="/images/logo-mark.png" alt="" width={185} height={136} loading="eager" style={{ height: "auto" }} />
          Shieldwave
        </Link>
        <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <div className={`links ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
          {links.map((l) => {
            const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>{l.label}</Link>
            );
          })}
          <Link className="btn" href="/contact">Get a free quote</Link>
        </div>
      </div>
    </nav>
  );
}
