import Link from "next/link";
import { site } from "@/lib/content";
import Icon from "./Icon";
import Reveal from "./Reveal";

/** Final call to action: a navy card inside a light section, so it reads as its own block. */
export default function CallToAction() {
  return (
    <section className="cta-sec">
      <div className="wrap">
        <Reveal className="cta-card">
          <h2>Tell us what you need</h2>
          <p>We will look at your space and give you a clear plan and price.</p>
          <div className="ctas">
            <a className="btn light" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> Message us on WhatsApp</a>
            <Link className="btn ghost" href="/contact">Request a quote <Icon name="arrow" size={18} /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
