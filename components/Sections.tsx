import Image from "next/image";
import { faqs, problems, projects, steps, strengths } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export function WhyItMatters() {
  return (
    <section className="dark">
      <div className="wrap">
        <SectionHead tag="WHY IT MATTERS" title="Don't wait for a problem to find the gap" />
        <div className="grid">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12} className="glass">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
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
        <SectionHead tag="SEE IT IN ACTION" title="What we can set up for you" />
        <Reveal>
          <video className="promo" src="/videos/shieldwave-promo-landscape.mp4" poster="/images/thumbnail-promo-landscape.jpg" controls playsInline preload="none" />
        </Reveal>
      </div>
    </section>
  );
}

export function Projects() {
  if (projects.length === 0) return null;
  return (
    <section id="work">
      <div className="wrap">
        <SectionHead tag="OUR WORK" title="Recent installations" />
        <div className="grid">
          {projects.map((p, i) => (
            <Reveal key={p.title} className="card">
              <Image src={p.image} alt={p.title} width={1200} height={900} sizes="(max-width: 1200px) 100vw, 1140px" loading={i < 3 ? "eager" : "lazy"} style={{ height: "auto" }} />
              <div className="card-body">
                <h3>{p.title}</h3>
                <p>{p.place}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="soft">
      <div className="wrap">
        <SectionHead tag="HOW IT WORKS" title="Four simple steps" />
        <div className="grid">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12} className="step">
              <b>0{i + 1}</b>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Strengths() {
  return (
    <section>
      <div className="wrap">
        <SectionHead tag="WHY SHIELDWAVE" title="Your trusted IT & security partner" />
        <div className="whys">
          {strengths.map((s, i) => <Reveal key={s} delay={i * 0.08} className="why">{s}</Reveal>)}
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
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
