import { stats } from "@/lib/content";
import CountUp from "./CountUp";
import Reveal from "./Reveal";

/** Navy band with a few true numbers (lib/content.ts). Hidden with fewer than 3. */
export default function StatsBand() {
  if (stats.length < 3) return null;
  return (
    <section className="stats" aria-labelledby="stats-title">
      <div className="wrap">
        <Reveal>
          <h2 id="stats-title">Security and networking, handled by one team</h2>
          <span className="bar" aria-hidden="true" />
        </Reveal>
        <dl style={{ ["--n" as string]: stats.length }}>
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd><CountUp value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
