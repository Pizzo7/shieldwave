import Link from "next/link";
import { services } from "@/lib/content";
import LoopVideo from "./LoopVideo";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import TiltCard from "./TiltCard";

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <SectionHead tag="OUR SERVICES" title="Secure and connected, from cable to software" />
        <div className="grid cards">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.08} from={i % 2 ? "right" : "left"}>
              <TiltCard className="card">
                <div className="card-media"><LoopVideo name={s.media} /></div>
                <div className="card-body">
                  <h3 className="z2">{s.title}</h3>
                  <ul className="ticks">
                    {s.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <Link className="more" href={`/services/${s.slug}`}>Learn more <span aria-hidden="true">→</span><span className="sr">about {s.title}</span></Link>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
