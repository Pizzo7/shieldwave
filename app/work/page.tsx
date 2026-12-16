import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import PageHero from "@/components/PageHero";
import { Watch } from "@/components/Sections";
import WorkGallery from "@/components/WorkGallery";

export const metadata: Metadata = { title: "Our work" };

export default function WorkPage() {
  return (
    <>
      <PageHero tag="OUR WORK" title="Networking, CCTV and access control in action" text="A look at the kinds of systems we design and install." />
      <main>
        <WorkGallery />
        <Watch />
        <CallToAction />
      </main>
    </>
  );
}
