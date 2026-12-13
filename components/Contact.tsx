"use client";

import type { FormEvent } from "react";
import { services, site } from "@/lib/content";

export default function Contact() {
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const message = `Hello Shieldwave, I'm ${f.get("name")} (${f.get("phone")}). I need: ${f.get("service")}. ${f.get("message")}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }

  return (
    <section id="contact" className="dark">
      <div className="wrap contact">
        <div>
          <span className="tag">CONTACT US</span>
          <h2>Let&apos;s secure your space</h2>
          <p>{site.phones.map((p) => <a key={p.href} href={p.href}>{p.label}<br /></a>)}</p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>{site.address}</p>
        </div>
        <form onSubmit={send}>
          <input name="name" placeholder="Your name" aria-label="Your name" required />
          <input name="phone" type="tel" placeholder="Phone number" aria-label="Phone number" required />
          <select name="service" aria-label="Service">
            {services.map((s) => <option key={s.title}>{s.title}</option>)}
          </select>
          <textarea name="message" rows={4} placeholder="What do you need?" aria-label="What do you need?" />
          <button className="btn">Send on WhatsApp</button>
        </form>
      </div>
    </section>
  );
}
