import Link from "next/link";
import { links, services, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <h3>{site.name}</h3>
          <p>Innovate • Secure • Connect</p>
          <p>{site.address}</p>
        </div>
        <div>
          <h3>Pages</h3>
          {links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </div>
        <div>
          <h3>Services</h3>
          {services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}
        </div>
        <div>
          <h3>Contact</h3>
          {site.phones.map((p) => <a key={p.href} href={p.href}>{p.label}</a>)}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
      <p className="copy">© 2026 {site.name}</p>
    </footer>
  );
}
