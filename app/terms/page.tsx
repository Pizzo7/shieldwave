import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Terms of use" };

export default function Terms() {
  return (
    <LegalPage title="Terms of use" updated="December 2026">
      <p>By using this website you agree to these terms.</p>
      <h2>About this website</h2>
      <p>This website describes the services of {site.name}. The information is general. Services, scope and prices are agreed with you in a written or messaged quote before any work starts.</p>
      <h2>Quotes</h2>
      <p>A message through this website or the chat assistant is an enquiry, not an order. Nothing on this website is a fixed price or a promise of a delivery date.</p>
      <h2>Images</h2>
      <p>Some pictures on this website are illustrations and not photos of completed projects.</p>
      <h2>Our content</h2>
      <p>The text, logo, videos and designs on this website belong to {site.name}. Please ask before you copy them.</p>
      <h2>Changes</h2>
      <p>We may update this website and these terms from time to time.</p>
      <h2>Contact</h2>
      <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
