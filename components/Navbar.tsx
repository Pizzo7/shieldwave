"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { links, services } from "@/lib/content";
import { whatsappHref } from "@/lib/assistant";

const WA = whatsappHref("Hello Shieldwave Technologies, I would like to get a free quote for your networking, CCTV and access control services.");

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropShut, setDropShut] = useState(false); // hides the services menu right after a choice, until the pointer leaves
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function closeDrop() {
    setOpen(false);
    setDropShut(true);
    (document.activeElement as HTMLElement | null)?.blur();
  }

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <div className="nav-bar">
        <Link className="brand" href="/" aria-label="Shieldwave Technologies home">
          <span className="brand-logo"><Image src="/images/logo-mark.png" alt="" width={185} height={136} loading="eager" style={{ width: 30, height: "auto" }} /></span>
          <span className="brand-text">
            <strong>Shieldwave</strong>
          </span>
        </Link>

        <span className="nav-div" aria-hidden="true" />

        <nav className="nav-links" id="main-menu" aria-label="Main">
          {links.map((l) => {
            const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
            if (l.href === "/services") {
              return (
                <div key={l.href} className={`has-menu ${dropShut ? "shut" : ""}`} onMouseLeave={() => setDropShut(false)}>
                  <button type="button" aria-haspopup="true" className={active ? "active" : ""} onFocus={() => setDropShut(false)} onClick={() => { setDropShut(true); (document.activeElement as HTMLElement | null)?.blur(); router.push("/services"); }}>
                    {l.label}
                    <svg className="chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                  </button>
                  <div className="drop">
                    <Link className="menu-sub" href="/services" onClick={closeDrop}>Services</Link>
                    {services.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} onClick={closeDrop}>
                        {s.title}
                        <small>{s.summary}</small>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <Link key={l.href} href={l.href} className={active ? "active" : ""} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            );
          })}
          <a className="menu-cta" href={WA} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Let&apos;s talk</a>
        </nav>

        <a className="nav-cta" href={WA} target="_blank" rel="noopener noreferrer">
          <span>Let&apos;s talk</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>

        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>
          <i /><i /><i />
        </button>
      </div>
    </header>
  );
}
