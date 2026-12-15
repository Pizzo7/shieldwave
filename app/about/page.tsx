import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import LoopVideo from "@/components/LoopVideo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { Process, Strengths } from "@/components/Sections";
import { values } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero tag="ABOUT US" title="Your trusted IT & security partner" text="Shieldwave Technologies is based in Community 10, Tema." />
      <main>
        <section>
          <div className="wrap split">
            <Reveal>
              <h2>Who we are</h2>
              <p>We design, install and configure reliable security and networking solutions to keep your home, office and business safe and connected.</p>
              <p>We also design software, websites and online stores, and support what we build.</p>
            </Reveal>
            <Reveal delay={0.12} className="media"><LoopVideo name="service-cctv" /></Reveal>
          </div>
        </section>
        <section className="soft">
          <div className="wrap">
            <SectionHead tag="WHAT GUIDES US" title="Innovate. Secure. Connect." />
            <div className="grid">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.12}>
                  <div className="panel"><h3>{v.title}</h3><p>{v.text}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <Strengths />
        <Process />
        <CallToAction />
      </main>
    </>
  );
}
