import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="December 2026"
      other={{ href: "/terms", label: "Read the terms of use" }}
      intro={<p><strong>{site.name}</strong> respects your privacy. This page explains in simple words what we collect on this website and why.</p>}
      sections={[
        { id: "collect", title: "What we collect", body: <>
          <p>If you use the contact or quote form, we receive what you type: your phone number, email, the service you pick and your message. Your name is optional.</p>
          <p>If you message us on WhatsApp or call us, we see the details you share in that conversation.</p>
        </> },
        { id: "use", title: "How we use it", body: <p>We use your details only to reply to your enquiry, give you a quote and provide the service you ask for. We do not sell your details.</p> },
        { id: "chat", title: "The chat assistant", body: <p>The chat assistant on this website answers from fixed information. What you type in it is not sent to us and is not stored. Please do not type passwords, card numbers or ID numbers.</p> },
        { id: "cookies", title: "Cookies and tracking", body: <p>This website does not use advertising cookies. If we add analytics later, we will update this page.</p> },
        { id: "choices", title: "Your choices", body: <p>You can ask us to correct or delete the details you sent us. Write to <a href={`mailto:${site.email}`}>{site.email}</a>.</p> },
        { id: "contact", title: "Contact", body: <>
          <p>{site.name}</p>
          <p>{site.address}</p>
          <p>Phone: {site.phones.map((p, i) => <span key={p.href}>{i > 0 && " or "}<a href={p.href}>{p.label}</a></span>)}</p>
        </> },
      ]}
    />
  );
}
