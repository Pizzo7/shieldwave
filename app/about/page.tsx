import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import LoopVideo from "@/components/LoopVideo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import SectionHead from "@/components/SectionHead";
import { Process, Strengths } from "@/components/Sections";
import { about, values } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero tag="ABOUT US" title="Your trusted IT & security partner" text="Innovative tech solutions to help businesses grow." />
      <main>
        <section>
          <div className="wrap split">
            <Reveal from="left">
              <h2>Who we are</h2>
              <p>{about.intro}</p>
              <p>{about.closing}</p>
            </Reveal>
            <Reveal from="right" delay={0.12} className="media"><LoopVideo name="service-cctv" /></Reveal>
          </div>
        </section>
        <section className="soft">
          <div className="wrap">
            <SectionHead tag="WHAT WE STAND FOR" title="Our mission and vision" />
            <div className="grid two">
              {[{ t: "Our mission", x: about.mission }, { t: "Our vision", x: about.vision }].map((m, i) => (
                <Reveal key={m.t} from={i ? "right" : "left"}>
                  <TiltCard className="panel"><h3 className="z2">{m.t}</h3><p className="z1">{m.x}</p></TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <SectionHead tag="OUR VALUES" title="Innovation, integrity, excellence" />
            <div className="grid">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.12} from={["left", "up", "right"][i % 3] as "left" | "up" | "right"}>
                  <TiltCard className="panel"><h3 className="z2">{v.title}</h3><p className="z1">{v.text}</p></TiltCard>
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
