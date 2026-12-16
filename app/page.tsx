import Hero from "@/components/Hero";
import { Faq, Process, Projects, Strengths, Watch, WhyItMatters } from "@/components/Sections";
import Services from "@/components/Services";
import StatsBand from "@/components/StatsBand";
import QuickQuote from "@/components/QuickQuote";
import Welcome from "@/components/Welcome";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Welcome />
        <Services />
        <Projects />
        <WhyItMatters />
        <Watch />
        <StatsBand />
        <Process />
        <Strengths />
        <Faq />
        <QuickQuote />
      </main>
    </>
  );
}
