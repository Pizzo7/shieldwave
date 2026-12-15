import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import LoopVideo from "@/components/LoopVideo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { Projects, Watch } from "@/components/Sections";
import { projects, services } from "@/lib/content";

export const metadata: Metadata = { title: "Our work" };

export default function WorkPage() {
  return (
    <>
      <PageHero tag="OUR WORK" title="What we set up" text="A look at the kinds of systems we design and install." />
      <main>
        <Projects />
        {projects.length === 0 && (
          <section>
            <div className="wrap">
              <SectionHead tag="EXAMPLES" title="Typical setups" text="These are illustrations, not photos of completed projects." />
              <div className="grid">
                {services.map((s, i) => (
                  <Reveal key={s.slug} delay={i * 0.1} className="card">
                    <LoopVideo name={s.media} />
                    <div className="card-body">
                      <h3>{s.title}</h3>
                      <p className="note">Illustration</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}
        <Watch />
        <CallToAction />
      </main>
    </>
  );
}
