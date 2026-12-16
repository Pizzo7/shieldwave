"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { services, site } from "@/lib/content";
import { showToast } from "@/lib/toast";
import { FIELD_MAX, SERVICE_OPTIONS, validate, type ContactErrors, type ContactValues } from "@/lib/validate";
import Icon from "./Icon";
import Reveal from "./Reveal";

const EMPTY: ContactValues = { name: "", phone: "", email: "", service: services[0].title, message: "" };

function waLink(v: ContactValues) {
  const text = `Hello Shieldwave, I'm ${v.name.trim() || "a visitor"} (${v.phone.trim() || "no phone given"}). I need: ${v.service}. ${v.message.trim()}`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Short quote form at the bottom of the home page. Same checks and email route as the contact page. */
export default function QuickQuote() {
  const id = useId();
  const honey = useRef<HTMLInputElement>(null);
  const [v, setV] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sending, setSending] = useState(false);
  const set = (k: keyof ContactValues, val: string) => setV((p) => ({ ...p, [k]: val.slice(0, k === "message" ? FIELD_MAX.message : 200) }));
  const check = (k: keyof ContactValues) => setErrors((p) => ({ ...p, [k]: validate(v)[k] }));

  async function send(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const found = validate(v);
    setErrors(found);
    const first = (["phone", "email", "service", "message"] as const).find((k) => found[k]);
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, company: honey.current?.value ?? "" }) });
      if (res.ok) {
        showToast({ kind: "success", title: "Request sent", text: "Thank you. We will reply with a quote soon." });
        setV(EMPTY);
        setErrors({});
      } else if (res.status === 429) {
        showToast({ kind: "error", title: "Too many messages", text: "Please wait a few minutes, or message us on WhatsApp.", action: { label: "Open WhatsApp", href: waLink(v) } });
      } else {
        showToast({ kind: "error", title: "Email is not available right now", text: "You can send the same request on WhatsApp instead.", action: { label: "Send on WhatsApp", href: waLink(v) } });
      }
    } catch {
      showToast({ kind: "error", title: "No connection", text: "Check your internet, or send the request on WhatsApp.", action: { label: "Send on WhatsApp", href: waLink(v) } });
    } finally {
      setSending(false);
    }
  }

  const field = (k: keyof ContactValues) => ({
    id: `${id}-${k}`, name: k, value: v[k], "aria-invalid": !!errors[k], "aria-describedby": `${id}-${k}-err`,
    onChange: (e: { target: { value: string } }) => set(k, e.target.value), onBlur: () => check(k),
  });
  const err = (k: keyof ContactValues) => <p id={`${id}-${k}-err`} className="ferr" aria-live="polite">{errors[k]}</p>;

  return (
    <section className="cta-sec" id="quote">
      <div className="wrap">
        <div className="cta-card quote-card">
          <Reveal from="left" className="auto quote-text">
            <h2>Get a free quote</h2>
            <p>Tell us what you need. We will look at your space and reply with a clear plan and price before any work starts.</p>
            <ul>
              <li><Icon name="check" size={18} /> Free site visit and quote</li>
              <li><Icon name="check" size={18} /> Clear price before work starts</li>
              <li><Icon name="check" size={18} /> Reply on WhatsApp, call or email</li>
            </ul>
          </Reveal>
          <Reveal from="right" delay={0.1} className="auto">
            <form onSubmit={send} noValidate>
              <div className="frow">
                <div><label htmlFor={`${id}-name`}>Full name <small>(optional)</small></label><input {...field("name")} autoComplete="name" maxLength={FIELD_MAX.name} placeholder="Your full name" />{err("name")}</div>
                <div><label htmlFor={`${id}-phone`}>Phone <i>*</i></label><input {...field("phone")} type="tel" autoComplete="tel" maxLength={FIELD_MAX.phone} placeholder="+233 ..." />{err("phone")}</div>
              </div>
              <div className="frow">
                <div><label htmlFor={`${id}-email`}>Email <i>*</i></label><input {...field("email")} type="email" autoComplete="email" maxLength={FIELD_MAX.email} placeholder="name@gmail.com" />{err("email")}</div>
                <div><label htmlFor={`${id}-service`}>Service <i>*</i></label>
                  <select {...field("service")}>{SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}</select>{err("service")}</div>
              </div>
              <div><label htmlFor={`${id}-message`}>What do you need? <i>*</i></label>
                <textarea {...field("message")} rows={3} maxLength={FIELD_MAX.message} placeholder="For example: 8 cameras for a shop in Tema" />{err("message")}</div>
              <div className="hp" aria-hidden="true"><label>Company<input ref={honey} name="company" tabIndex={-1} autoComplete="off" /></label></div>
              <button className="btn" disabled={sending}>{sending ? <span className="spin" aria-hidden="true" /> : <Icon name="arrow" size={18} />}{sending ? "Sending…" : "Send request"}</button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
