import Image from "next/image";
import Link from "next/link";
import { faqs, problems, services, showcase, strengths } from "@/lib/content";
import { whatsappHref } from "@/lib/assistant";
import Icon from "./Icon";
import PromoPlayer from "./PromoPlayer";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import TiltCard from "./TiltCard";

export { default as Process } from "./Process";

export function WhyItMatters() {
  return (
    <section className="dark">
      <div className="wrap">
        <SectionHead tag="WHY IT MATTERS" title="Don't wait for a problem to find the gap" />
        <div className="grid">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} from={["left", "up", "right"][i] as "left" | "up" | "right"}>
              <TiltCard className="glass">
                <span className="icon-tile z3"><Icon name={p.icon} /></span>
                <h3 className="z2">{p.title}</h3>
                <p className="z1">{p.text}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Watch() {
  return (
    <section id="watch">
      <div className="wrap">
        <div className="watch-card">
          <Reveal from="left" className="watch-text">
            <span className="tag">SEE IT IN ACTION</span>
            <h2>What we can set up for you</h2>
            <p>A short look at the networking, CCTV, access control and software work we do for homes and businesses.</p>
            <ul className="watch-list">
              {services.map((s) => <li key={s.slug}><Icon name="check" size={18} />{s.title}</li>)}
            </ul>
            <a className="btn" href={whatsappHref("Hello Shieldwave Technologies, I watched your video and would like to talk about a project.")} target="_blank" rel="noopener noreferrer">Let&apos;s talk<span className="sr"> (opens WhatsApp in a new tab)</span></a>
          </Reveal>
          <Reveal from="right" className="watch-video">
            <PromoPlayer />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const items = showcase.slice(0, 3);
  return (
    <section id="work">
      <div className="wrap">
        <SectionHead tag="OUR WORK" title="Installations we do" />
        <div className="grid cards">
          {items.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} from={["left", "up", "right"][i] as "left" | "up" | "right"}>
              <TiltCard className="card">
                <div className="card-media">
                  <Image src={p.image} alt={p.title} width={1600} height={1000} sizes="(max-width: 1200px) 100vw, 380px" style={{ height: "auto" }} />
                </div>
                <div className="card-body">
                  <span className="tag z1">{p.category.toUpperCase()}</span>
                  <h3 className="z2" style={{ marginTop: 6 }}>{p.title}</h3>
                  <p className="note">{p.text}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <p style={{ textAlign: "center", marginTop: 30 }}><Link className="btn" href="/work">See all our work</Link></p>
      </div>
    </section>
  );
}

export function Strengths() {
  return (
    <section>
      <div className="wrap">
        <SectionHead tag="WHY SHIELDWAVE" title="Your trusted IT & security partner" />
        <div className="why-grid">
          {strengths.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08} className="why-item">
              <TiltCard className={`why-card ${s.highlight ? "hi" : ""}`}>
                <h3 className="z2">{s.title}</h3>
                <p className="z1">{s.text}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="soft">
      <div className="wrap">
        <SectionHead tag="FAQ" title="Common questions" />
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.06}>
            <details>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
