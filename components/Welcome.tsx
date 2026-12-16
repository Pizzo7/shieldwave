import Reveal from "./Reveal";

/** Short welcome line under the hero, in the company's own words. */
export default function Welcome() {
  return (
    <section className="welcome">
      <div className="wrap">
        <Reveal>
          <p>
            Welcome to <strong>Shieldwave Technologies</strong>. We are an IT company in Tema that designs, installs and looks after networks, CCTV and access control, and builds software that helps businesses run better. <em>Thank you for choosing to surf the waves.</em>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
