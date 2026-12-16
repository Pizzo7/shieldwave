import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="December 2026">
      <p>{site.name} respects your privacy. This page explains what we collect on this website and why.</p>
      <h2>What we collect</h2>
      <p>If you use the contact form, we receive the name, phone number, email (if you give one), service and message you type. If you message us on WhatsApp or call us, we see the details you share in that conversation.</p>
      <h2>How we use it</h2>
      <p>We use your details only to reply to your enquiry, give you a quote and provide the service you ask for. We do not sell your details.</p>
      <h2>The chat assistant</h2>
      <p>The chat assistant on this website answers from fixed information. What you type in it is not sent to us and is not stored. Please do not type passwords, card numbers or ID numbers.</p>
      <h2>Cookies and tracking</h2>
      <p>This website does not use advertising cookies. If we add analytics later, we will update this page.</p>
      <h2>Your choices</h2>
      <p>You can ask us to correct or delete the details you sent us. Write to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      <h2>Contact</h2>
      <p>{site.name}, {site.address}. Phone: {site.phones.map((p) => p.label).join(" or ")}.</p>
    </LegalPage>
  );
}
