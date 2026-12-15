import CallToAction from "@/components/CallToAction";
import Hero from "@/components/Hero";
import { Faq, Process, Strengths, Watch, WhyItMatters } from "@/components/Sections";
import Services from "@/components/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Services />
        <WhyItMatters />
        <Watch />
        <Process />
        <Strengths />
        <Faq />
        <CallToAction />
      </main>
    </>
  );
}
