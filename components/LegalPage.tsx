import type { ReactNode } from "react";
import PageHero from "./PageHero";

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero tag="LEGAL" title={title} text={`Last updated ${updated}`} />
      <main><section><div className="wrap legal">{children}</div></section></main>
    </>
  );
}
