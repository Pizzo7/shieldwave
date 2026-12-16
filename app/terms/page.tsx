import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Terms of use" };

export default function Terms() {
  return (
    <LegalPage
      title="Terms of use"
      updated="December 2026"
      other={{ href: "/privacy", label: "Read the privacy policy" }}
      intro={<p>By using this website you agree to these terms. They are short and written in simple words.</p>}
      sections={[
        { id: "about", title: "About this website", body: <p>This website describes the services of {site.name}. The information is general. Services, scope and prices are agreed with you in a written or messaged quote before any work starts.</p> },
        { id: "quotes", title: "Quotes", body: <p>A message through this website or the chat assistant is an enquiry, not an order. Nothing on this website is a fixed price or a promise of a delivery date.</p> },
        { id: "images", title: "Images", body: <p>Some pictures on this website are illustrations or stock photos and not photos of completed projects.</p> },
        { id: "content", title: "Our content", body: <p>The text, logo, videos and designs on this website belong to {site.name}. Please ask before you copy them.</p> },
        { id: "changes", title: "Changes", body: <p>We may update this website and these terms from time to time.</p> },
        { id: "contact", title: "Contact", body: <p>Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p> },
      ]}
    />
  );
}
