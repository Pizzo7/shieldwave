import Link from "next/link";
import { services } from "@/lib/content";
import CallToAction from "./CallToAction";
import LoopVideo from "./LoopVideo";
import PageHero from "./PageHero";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function ServicePage({ slug }: { slug: string }) {
  const service = services.find((s) => s.slug === slug)!;
  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero tag="SERVICES" title={service.title} text={service.summary} />
      <main>
        <section>
          <div className="wrap split">
            <Reveal className="media"><LoopVideo name={service.media} /></Reveal>
            <Reveal delay={0.12}>
              <h2>What we do</h2>
              <p>{service.intro}</p>
              <ul className="ticks">{service.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </Reveal>
          </div>
        </section>
        <section className="soft">
          <div className="wrap">
            <SectionHead tag="WHO IT IS FOR" title="Is this what you need?" />
            <div className="grid">
              {service.audience.map((a, i) => (
                <Reveal key={a} delay={i * 0.1}><div className="panel"><h3>{a}</h3></div></Reveal>
              ))}
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <SectionHead tag="MORE FROM US" title="Other services" />
            <div className="grid">
              {others.map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.1}>
                  <div className="panel">
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                    <Link className="more" href={`/services/${s.slug}`}>Learn more →</Link>
                  </div>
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
