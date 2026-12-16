import Link from "next/link";
import DeviceShowcase from "./DeviceShowcase";
import { whatsappHref } from "@/lib/assistant";

/** Home page hero. The text fades up on load with CSS, so it shows before JavaScript loads. */
export default function Hero() {
  return (
    <header id="top" className="hero2">
      <div className="wrap hero2-grid">
        <div>
          <span className="eyebrow fade-up">INNOVATE • SECURE • CONNECT</span>
          <h1 className="fade-up" style={{ ["--d" as string]: "80ms" }}>
            <span>Networking,</span>
            <span>CCTV &amp; Access</span>
            <span className="accent">Control, installed.</span>
          </h1>
          <p className="fade-up" style={{ ["--d" as string]: "160ms" }}>
            We design, install and configure reliable security and networking solutions to keep your home, office and business safe and connected.
          </p>
          <div className="ctas fade-up" style={{ ["--d" as string]: "240ms" }}>
            <Link className="btn" href="/contact">Request a quote</Link>
            <a className="btn outline" href={whatsappHref("Hello Shieldwave Technologies, I would like to ask about your networking, CCTV and access control services.")} target="_blank" rel="noopener noreferrer">Chat on WhatsApp<span className="sr"> (opens in a new tab)</span></a>
          </div>
        </div>
        <DeviceShowcase />
      </div>
    </header>
  );
}
