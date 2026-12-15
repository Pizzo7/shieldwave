import Link from "next/link";
import { site } from "@/lib/content";
import LoopVideo from "./LoopVideo";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <header id="top" className="hero">
      <LoopVideo name="hero-loop" className="hero-video" />
      <div className="wrap">
        <div className="hero-copy">
          <Reveal><span className="pill">INNOVATE • SECURE • CONNECT</span></Reveal>
          <Reveal delay={0.1}><h1>Networking, <em>CCTV &amp; Access Control</em> installation</h1></Reveal>
          <Reveal delay={0.2}>
            <p>We design, install and configure reliable security and networking solutions to keep your home, office and business safe and connected.</p>
          </Reveal>
          <Reveal delay={0.3} className="ctas">
            <Link className="btn" href="/contact">Request a quote</Link>
            <a className="btn ghost" href={site.phones[0].href}>Call us today</a>
          </Reveal>
        </div>
      </div>
    </header>
  );
}
