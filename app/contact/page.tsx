import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageHero from "@/components/PageHero";
import TiltCard from "@/components/TiltCard";
import Reveal from "@/components/Reveal";
import { Faq } from "@/components/Sections";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address + ", Ghana")}`;
  return (
    <>
      <PageHero tag="CONTACT" title="Talk to us" text="Call, send a WhatsApp message or fill in the form." />
      <main>
        <section>
          <div className="wrap grid info-grid">
            <Reveal from="left"><TiltCard className="panel"><h3>Call</h3>{site.phones.map((p) => <p key={p.href}><a href={p.href}>{p.label}</a></p>)}</TiltCard></Reveal>
            <Reveal delay={0.1}><TiltCard className="panel"><h3>WhatsApp</h3><p>Send us your question.</p><a className="more" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Open chat →</a></TiltCard></Reveal>
            <Reveal from="right" delay={0.2}><TiltCard className="panel"><h3>Visit</h3><p>{site.address}</p><a className="more" href={map} target="_blank" rel="noopener noreferrer">Find on map →</a></TiltCard></Reveal>
          </div>
        </section>
        <Contact />
        <Faq />
      </main>
    </>
  );
}
