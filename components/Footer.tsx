import Image from "next/image";
import Link from "next/link";
import { links, services, site } from "@/lib/content";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Reveal className="auto">
          <div className="foot-brand">
            <span className="brand-logo"><Image src="/images/logo-mark.png" alt="" width={185} height={136} style={{ width: 30, height: "auto" }} /></span>
            <h3>{site.name}</h3>
          </div>
          <p>Innovate • Secure • Connect</p>
          <p>{site.address}</p>
        </Reveal>
        <Reveal delay={0.08} className="auto">
          <h3>Pages</h3>
          {links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </Reveal>
        <Reveal delay={0.16} className="auto">
          <h3>Services</h3>
          {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}
        </Reveal>
        <Reveal delay={0.24} className="auto">
          <h3>Contact</h3>
          {site.phones.map((p) => <a key={p.href} href={p.href}>{p.label}</a>)}
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr"> (opens in a new tab)</span></a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram<span className="sr"> (opens in a new tab)</span></a>
        </Reveal>
      </div>
      <div className="wrap copy">
        <span>© 2026 {site.name}. All rights reserved.</span>
        <span className="copy-links"><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of use</Link></span>
      </div>
    </footer>
  );
}
