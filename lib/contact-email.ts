import { site } from "@/lib/content";
import type { ContactValues } from "@/lib/validate";

/** Make visitor text safe to put inside HTML. */
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Remove line breaks and control characters, so text can never add an email header. */
export const headerSafe = (s: string) => s.replace(/[\u0000-\u001F\u007F\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim();

/** "Other" (or no choice) is not a real service name, so it is left out of wording. */
const serviceLabel = (service: string) => (service && service !== "Other" ? service : "");

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://shieldwavetech.org").replace(/\/+$/, "");
const SITE_LABEL = SITE_URL.replace(/^https?:\/\//, "");
/** Logo for the top of the automatic reply: a PNG on the real site address (Gmail blocks SVG). */
const LOGO_URL = `${SITE_URL}/images/logo-mark.png`;

/** Reply-To for the enquiry: "Name <email>" when there is a name, so a reply from Gmail goes to the visitor. */
export function enquiryReplyTo(e: ContactValues) {
  const name = headerSafe(e.name).replace(/["<>]/g, "");
  return name ? `${name} <${e.email.trim()}>` : e.email.trim();
}

/** "Hi Ama," from the first word of the name only (max 30 characters), or "Hi there,". */
export function greetingFor(name: string) {
  const first = headerSafe(name).split(" ")[0]?.slice(0, 30) ?? "";
  return first ? `Hi ${first.charAt(0).toLocaleUpperCase("en") + first.slice(1)},` : "Hi there,";
}

/** The email that comes to the business. */
export function enquiryEmail(e: ContactValues, sentAt: Date) {
  const when = `${new Intl.DateTimeFormat("en-GB", { dateStyle: "full", timeStyle: "short", timeZone: "Africa/Accra" }).format(sentAt)} (Ghana time)`;
  const name = headerSafe(e.name);
  const service = serviceLabel(e.service);
  const rows: [string, string][] = [
    ["Name", name || "not given"],
    ["Email", e.email.trim()],
    ["Phone", e.phone.trim()],
    ["Service", e.service],
    ["Sent", when],
  ];
  return {
    subject: headerSafe(`New enquiry from ${name || e.email.trim()}${service ? `: ${service}` : ""}`),
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${e.message.trim()}\n`,
    html: `<div style="font-family:Arial,sans-serif;color:#02214d;line-height:1.5">
<h2 style="margin:0 0 16px">New enquiry from the website</h2>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">
${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#475569">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`).join("\n")}
</table>
<p style="margin:16px 0 4px;color:#475569">Message</p>
<p style="margin:0;white-space:pre-wrap;border:1px solid #E2E8F0;border-radius:8px;padding:12px">${escapeHtml(e.message.trim())}</p>
</div>`,
  };
}

/**
 * Automatic reply to the visitor. It never repeats their message or full name:
 * only the first word of the name and the service they picked from the list.
 * Do not add reply times, prices or promises here unless they are true.
 */
export function autoReplyEmail(service: string, name = "") {
  const greeting = greetingFor(name);
  const about = serviceLabel(service);
  const para = [
    `Thank you for contacting ${site.name}. This is an automatic message to let you know that we received your enquiry${about ? ` about ${about}` : ""}.`,
    "You do not need to do anything else. One of our team will read your message and reply to you shortly.",
    "If you want to add something, just reply to this email.",
  ];
  const signOff = ["Innovate \u2022 Secure \u2022 Connect", site.name, "Tema, Ghana"];

  const text = `${greeting}\n\n${para.join("\n\n")}\n\n${signOff.join("\n")}\n${SITE_LABEL}\n`;

  const p = (s: string) => `<p style="margin:0 0 16px;font-size:16px;line-height:24px;color:#02214d">${s}</p>`;
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>We received your message</title></head>
<body style="margin:0;padding:0;background:#FFFFFF">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFFFFF"><tr><td align="center" style="padding:24px 16px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;font-family:Arial,Helvetica,sans-serif;color:#02214d">
<tr><td style="padding:0 0 24px">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="padding:0 12px 0 0"><img src="${LOGO_URL}" width="44" height="auto" alt="" style="display:block;border:0;width:44px;height:auto"></td>
<td style="font-size:20px;font-weight:bold;color:#02214d">Shieldwave</td>
</tr></table>
</td></tr>
<tr><td>
${p(escapeHtml(greeting))}
${para.map((s) => p(escapeHtml(s))).join("\n")}
<p style="margin:24px 0 0;font-size:16px;line-height:24px;color:#02214d">${signOff.map((s, i) => (i === 0 ? `<strong>${escapeHtml(s)}</strong>` : escapeHtml(s))).join("<br>")}</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:16px 0 0"><tr><td style="border-radius:8px;background:#1274cf">
<a href="${SITE_URL}" style="display:inline-block;padding:12px 20px;font-size:15px;font-weight:bold;color:#FFFFFF;text-decoration:none;border-radius:8px">${SITE_LABEL}</a>
</td></tr></table>
</td></tr>
</table>
</td></tr></table>
</body></html>`;

  return { subject: `We received your message | ${site.name}`, text, html };
}
