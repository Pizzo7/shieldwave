import Link from "next/link";
import { services } from "@/lib/content";
import LoopVideo from "./LoopVideo";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <SectionHead tag="OUR SERVICES" title="Secure and connected, from cable to software" />
        <div className="grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12} className="card">
              <LoopVideo name={s.media} />
              <div className="card-body">
                <h3>{s.title}</h3>
                <ul className="ticks">
                  {s.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link className="more" href={`/services/${s.slug}`}>Learn more →</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
