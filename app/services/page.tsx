import type { Metadata } from "next";
import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import Icon from "@/components/Icon";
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
            <div className="grid cards svc-grid">
              {services.map((s, i) => (
                <Reveal key={s.slug} delay={(i % 2) * 0.1} from={i % 2 ? "right" : "left"}>
                  <TiltCard className="card">
                    <div className="card-media"><LoopVideo name={s.media} /><span className="svc-num">0{i + 1}</span></div>
                    <div className="card-body">
                      <h2 className="z2">{s.title}</h2>
                      <p className="z1">{s.summary}</p>
                      <ul className="chips z1">
                        {s.items.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
                        {s.items.length > 4 && <li className="chip-more">+{s.items.length - 4} more</li>}
                      </ul>
                      <Link className="btn" href={`/services/${s.slug}`}>See details <Icon name="arrow" size={16} /></Link>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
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
