import Link from "next/link";
import { site } from "@/lib/content";
import Reveal from "./Reveal";

export default function CallToAction() {
  return (
    <section className="dark">
      <div className="wrap">
        <Reveal className="cta">
          <h2>Tell us what you need</h2>
          <p>We will look at your space and give you a clear plan and price.</p>
          <div className="ctas">
            <Link className="btn" href="/contact">Request a quote</Link>
            <a className="btn ghost" href={site.phones[0].href}>Call {site.phones[0].label}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
