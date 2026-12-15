import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero tag="404" title="Page not found" text="The page you asked for does not exist." />
      <main>
        <section>
          <div className="wrap"><Link className="btn" href="/">Go home</Link></div>
        </section>
      </main>
    </>
  );
}
