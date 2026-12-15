import type { Metadata } from "next";
import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import LoopVideo from "@/components/LoopVideo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/content";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero tag="OUR SERVICES" title="From cable to software" text="Four services that keep your home, office or business secure and connected." />
      <main>
        <section>
          <div className="wrap">
            {services.map((s, i) => (
              <div key={s.slug} className={`split ${i % 2 ? "flip" : ""}`}>
                <Reveal className="media"><LoopVideo name={s.media} /></Reveal>
                <Reveal delay={0.12}>
                  <h2>{s.title}</h2>
                  <p>{s.intro}</p>
                  <Link className="btn" href={`/services/${s.slug}`}>See details</Link>
                </Reveal>
              </div>
            ))}
          </div>
        </section>
        <CallToAction />
      </main>
    </>
  );
}
