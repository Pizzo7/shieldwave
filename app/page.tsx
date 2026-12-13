import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { Faq, Process, Projects, Strengths, Watch, WhyItMatters } from "@/components/Sections";
import Services from "@/components/Services";
import { site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Services />
        <WhyItMatters />
        <Watch />
        <Projects />
        <Process />
        <Strengths />
        <Faq />
        <Contact />
      </main>
      <footer>© 2026 {site.name} · Innovate • Secure • Connect</footer>
      <a className="wa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
    </>
  );
}
