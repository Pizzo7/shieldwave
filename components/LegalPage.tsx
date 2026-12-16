import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/content";
import Icon from "./Icon";
import PageHero from "./PageHero";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Privacy and Terms pages: contents list on the left (a chip list on phones), numbered section cards on the right. */
export default function LegalPage({ title, updated, intro, sections, other }: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
  other: { href: string; label: string };
}) {
  return (
    <>
      <PageHero title={title} text={`Last updated ${updated}`} />
      <main>
        <section className="legal-sec">
          <div className="wrap legal-grid">
            <aside className="legal-toc" aria-label="On this page">
              <p className="toc-title">On this page</p>
              <ol>
                {sections.map((s, i) => (
                  <li key={s.id}><a href={`#${s.id}`}><span>{i + 1}</span>{s.title}</a></li>
                ))}
              </ol>
              <Link className="toc-other" href={other.href}>{other.label} <Icon name="arrow" size={15} /></Link>
            </aside>

            <div className="legal-body">
              <div className="legal-intro">{intro}</div>
              {sections.map((s, i) => (
                <article key={s.id} id={s.id} className="legal-card">
                  <h2><span className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{s.title}</h2>
                  <div className="legal-text">{s.body}</div>
                </article>
              ))}
              <div className="legal-help">
                <div>
                  <h2>Questions about this page?</h2>
                  <p>Write to us and we will reply in plain words.</p>
                </div>
                <a className="btn light" href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
