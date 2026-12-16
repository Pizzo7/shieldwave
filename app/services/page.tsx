import type { Metadata } from "next";
import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import LoopVideo from "@/components/LoopVideo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import TiltCard from "@/components/TiltCard";
import { moreServices, services } from "@/lib/content";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero tag="OUR SERVICES" title="From cable to software" text="Networking, CCTV, access control and software design, plus other IT services for your business." />
      <main>
        <section>
          <div className="wrap">
            {services.map((s, i) => (
              <div key={s.slug} className={`split ${i % 2 ? "flip" : ""}`}>
                <Reveal from={i % 2 ? "right" : "left"} className="media"><LoopVideo name={s.media} /></Reveal>
                <Reveal from={i % 2 ? "left" : "right"} delay={0.12}>
                  <h2>{s.title}</h2>
                  <p>{s.intro}</p>
                  <Link className="btn" href={`/services/${s.slug}`}>See details</Link>
                </Reveal>
              </div>
            ))}
          </div>
        </section>
        <section className="soft">
          <div className="wrap">
            <SectionHead tag="ALSO AVAILABLE" title="More IT services" />
            <div className="grid two">
              {moreServices.map((m, i) => (
                <Reveal key={m.title} delay={(i % 2) * 0.1} from={i % 2 ? "right" : "left"}>
                  <TiltCard className="panel">
                    <h3 className="z2">{m.title}</h3>
                    <p className="z1">{m.text}</p>
                    <ul className="ticks z1">{m.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <CallToAction />
      </main>
    </>
  );
}
