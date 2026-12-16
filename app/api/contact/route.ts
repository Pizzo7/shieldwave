import { NextResponse } from "next/server";
import { site } from "@/lib/content";
import { validate, type ContactValues } from "@/lib/validate";

/**
 * Sends the contact form to the company's email through Resend (https://resend.com).
 * It needs two settings in .env.local:  RESEND_API_KEY  and  CONTACT_TO (where the mail goes).
 * Without them it answers 503, and the form offers WhatsApp instead. Nothing breaks.
 */
const hits = new Map<string, number[]>();
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Partial<ContactValues> & { company?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  if (body.company) return NextResponse.json({ ok: true }); // honeypot: bots fill this hidden field

  const v: ContactValues = {
    name: String(body.name ?? ""), phone: String(body.phone ?? ""), email: String(body.email ?? ""),
    service: String(body.service ?? ""), message: String(body.message ?? ""),
  };
  if (Object.keys(validate(v)).length) return NextResponse.json({ error: "Please check the form" }, { status: 422 });

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO;
  if (!key || !to) return NextResponse.json({ error: "Email is not set up yet" }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? `${site.name} <onboarding@resend.dev>`,
      to: [to],
      reply_to: v.email.trim() || undefined,
      subject: `New enquiry: ${v.service}`,
      html: `<h2>New website enquiry</h2><p><b>Name:</b> ${esc(v.name)}<br><b>Phone:</b> ${esc(v.phone)}<br><b>Email:</b> ${esc(v.email) || "not given"}<br><b>Service:</b> ${esc(v.service)}</p><p style="white-space:pre-wrap">${esc(v.message)}</p>`,
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "Could not send" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
