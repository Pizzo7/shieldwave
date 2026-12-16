"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { services, site } from "@/lib/content";
import { sendContact } from "@/lib/send-contact";
import { showToast } from "@/lib/toast";
import { FIELD_MAX, SERVICE_OPTIONS, validate, type ContactErrors, type ContactValues } from "@/lib/validate";
import Icon from "./Icon";
import Reveal from "./Reveal";

/** The current time. Only used in event handlers and effects, to time how long the form took. */
const clock = () => Date.now();

const EMPTY: ContactValues = { name: "", phone: "", email: "", service: services[0].title, message: "" };

function waLink(v: ContactValues) {
  const text = `Hello Shieldwave, I'm ${v.name.trim() || "a visitor"} (${v.phone.trim() || "no phone given"}). I need: ${v.service}. ${v.message.trim()}`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Contact form: checked as you leave each field and again on send. Tries email first, WhatsApp is the backup. */
export default function Contact() {
  const id = useId();
  const honey = useRef<HTMLInputElement>(null);
  const [v, setV] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sending, setSending] = useState(false);
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = clock();
  }, []);
  const set = (k: keyof ContactValues, val: string) => setV((p) => ({ ...p, [k]: val.slice(0, k === "message" ? FIELD_MAX.message : 200) }));
  const check = (k: keyof ContactValues) => setErrors((p) => ({ ...p, [k]: validate(v)[k] }));

  async function send(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const found = validate(v);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`${id}-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setSending(true);
    const result = await sendContact(v, honey.current?.value ?? "", clock() - startedAt.current);
    setSending(false);
    if (result.status === "ok") {
      showToast({
        kind: "success",
        title: "Message sent",
        text: result.confirm
          ? "Thank you. We sent a confirmation email to the address you entered, and we will reply by email. If you do not see it in a few minutes, check your spam folder."
          : "Thank you. We will reply to your email soon.",
      });
      setV(EMPTY);
      setErrors({});
      startedAt.current = clock();
    } else if (result.status === "fields") {
      setErrors(result.errors);
      const bad = (["name", "phone", "email", "service", "message"] as const).find((k) => result.errors[k]);
      if (bad) document.getElementById(`${id}-${bad}`)?.focus();
    } else {
      showToast({ kind: "error", title: "Message not sent", text: `${result.message} You can also send the same message on WhatsApp.`, action: { label: "Send on WhatsApp", href: waLink(v) } });
    }
  }

  function whatsapp() {
    const found = validate(v);
    const needed = { phone: found.phone, message: found.message };
    setErrors(found);
    if (Object.values(needed).some(Boolean)) return;
    window.open(waLink(v), "_blank", "noopener");
  }

  const field = (k: keyof ContactValues) => ({
    id: `${id}-${k}`, name: k, value: v[k], "aria-invalid": !!errors[k], "aria-describedby": `${id}-${k}-err`,
    onChange: (e: { target: { value: string } }) => set(k, e.target.value), onBlur: () => check(k),
  });
  const err = (k: keyof ContactValues) => <p id={`${id}-${k}-err`} className="ferr" aria-live="polite">{errors[k]}</p>;

  return (
    <section id="contact" className="dark">
      <div className="wrap contact">
        <Reveal from="left" className="auto">
          <span className="tag">CONTACT US</span>
          <h2>Let&apos;s secure your space</h2>
          <p className="c-lead">Tell us what you need and we will reply with a clear quote before any work starts.</p>
          <div className="c-rows">
            <a href={`mailto:${site.email}`}><span>Email</span>{site.email}</a>
            <div><span>Address</span>{site.address}</div>
          </div>
          <div className="map">
            <iframe
              title="Map showing the Shieldwave Technologies office in Tema"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.address + ", Ghana")}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address + ", Ghana")}`} target="_blank" rel="noopener noreferrer">Open in Google Maps<span className="sr"> (opens in a new tab)</span></a>
          </div>
        </Reveal>
        <Reveal from="right" delay={0.12} className="auto">
          <form onSubmit={send} noValidate>
            <div className="frow">
              <div><label htmlFor={`${id}-name`}>Full name <small>(optional)</small></label><input {...field("name")} autoComplete="name" maxLength={FIELD_MAX.name} placeholder="Your full name" />{err("name")}</div>
              <div><label htmlFor={`${id}-phone`}>Phone <i>*</i></label><input {...field("phone")} type="tel" autoComplete="tel" maxLength={FIELD_MAX.phone} placeholder="+233 ..." />{err("phone")}</div>
            </div>
            <div><label htmlFor={`${id}-email`}>Email <i>*</i></label><input {...field("email")} type="email" autoComplete="email" maxLength={FIELD_MAX.email} placeholder="name@gmail.com" />{err("email")}</div>
            <div><label htmlFor={`${id}-service`}>Service <i>*</i></label>
              <select {...field("service")}>{SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}</select>{err("service")}</div>
            <div className="fcount"><label htmlFor={`${id}-message`}>What do you need? <i>*</i></label>
              <textarea {...field("message")} rows={4} maxLength={FIELD_MAX.message} placeholder="Tell us a little about your place and what you want" />
              <span aria-hidden="true">{v.message.length}/{FIELD_MAX.message}</span>{err("message")}</div>
            <div className="hp" aria-hidden="true"><label>Company<input ref={honey} name="company" tabIndex={-1} autoComplete="off" /></label></div>
            <button className="btn" disabled={sending}>{sending ? <span className="spin" aria-hidden="true" /> : <Icon name="arrow" size={18} />}{sending ? "Sending…" : "Send message"}</button>
            <button type="button" className="btn wa-btn" onClick={whatsapp}><Icon name="chat" size={18} /> Send on WhatsApp instead</button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
