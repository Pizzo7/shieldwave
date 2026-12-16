/**
 * SHIELDWAVE ASSISTANT: every answer the chat can give lives in this file.
 * Rules: only write facts you are sure of. Never add prices or promises.
 * `keywords` are matched against what the visitor types (lower case). The answer with
 * the most matching keywords wins. If nothing matches, the `fallback` is shown with a WhatsApp button.
 * Nothing typed in the chat is sent anywhere or stored.
 */
import { faqs, services, site } from "./content";

export type AssistantAction =
  | { type: "whatsapp"; label: string; message?: string }
  | { type: "phone"; label: string }
  | { type: "link"; label: string; href: string };

export type AssistantAnswer = { id: string; keywords: string[]; text: string; actions?: AssistantAction[] };

const wa = `https://wa.me/${site.whatsapp}`;
export const whatsappHref = (message?: string) => (message ? `${wa}?text=${encodeURIComponent(message)}` : wa);

export const assistant = {
  name: "Shieldwave Assistant",
  label: "Automated assistant",
  greeting: "Hello! How can we help you?",
  intro: "I can answer simple questions about Shieldwave Technologies. For anything else, our team is happy to help on WhatsApp.",
  privacyNote: "Please don't share passwords, card numbers or ID numbers here.",
  placeholder: "Type your question…",

  quickQuestions: [
    { label: "What services do you offer?", answer: "services" },
    { label: "Can I view cameras on my phone?", answer: "remote" },
    { label: "How much does it cost?", answer: "cost" },
    { label: "Where are you?", answer: "location" },
    { label: "How do I contact you?", answer: "contact" },
  ],

  // Order matters when two answers match equally: specific topics come before the general "services" answer.
  answers: [
    { id: "cost", keywords: ["cost", "price", "prices", "pricing", "how much", "charge", "fee", "fees", "quote", "budget", "afford", "cheap", "expensive"],
      text: "The cost depends on your space and what you need. We visit or ask a few questions, then give you a clear quote before any work starts.",
      actions: [{ type: "whatsapp", label: "Ask for a quote on WhatsApp", message: "Hello Shieldwave, I would like a quote." }, { type: "link", label: "Request a quote", href: "/contact" }] },
    { id: "remote", keywords: ["phone", "mobile", "remote", "remotely", "view", "watch", "anywhere", "app"], text: faqs[0].a,
      actions: [{ type: "link", label: "See CCTV installation", href: "/services/cctv" }] },
    { id: "upgrade", keywords: ["upgrade", "existing", "old", "already have", "maintain", "maintenance", "repair", "fix"], text: faqs[1].a,
      actions: [{ type: "whatsapp", label: "Ask about an upgrade", message: "Hello Shieldwave, I have an existing system I would like to upgrade." }] },
    { id: "homes", keywords: ["home", "homes", "house", "business", "businesses", "office", "offices", "residential", "company"], text: faqs[2].a },
    { id: "access", keywords: ["access", "door", "fingerprint", "biometric", "keypad", "card", "attendance", "lock", "magnetic"],
      text: "We install card, PIN and fingerprint systems with magnetic locks or electric strikes, and we can link them to your CCTV.",
      actions: [{ type: "link", label: "See access control", href: "/services/access-control" }] },
    { id: "cctv", keywords: ["cctv", "camera", "cameras", "dvr", "nvr", "surveillance", "security", "ip camera"],
      text: "We plan camera placement, install the cameras and recorder, and set up viewing on mobile and PC.",
      actions: [{ type: "link", label: "See CCTV installation", href: "/services/cctv" }] },
    { id: "network", keywords: ["network", "networking", "wifi", "wi-fi", "lan", "wan", "router", "switch", "cabling", "cable", "internet", "access point"],
      text: "We design, install and configure wired and wireless networks, including structured cabling, switches, routers and Wi-Fi.",
      actions: [{ type: "link", label: "See networking", href: "/services/networking" }] },
    { id: "software", keywords: ["software", "website", "websites", "web", "ecommerce", "e-commerce", "store", "shop", "online"],
      text: "We design and develop websites and e-commerce sites, upgrade existing software and keep it maintained.",
      actions: [{ type: "link", label: "See software design", href: "/services/software-design" }] },
    { id: "location", keywords: ["where", "location", "located", "address", "office", "tema", "ghana", "based", "find you", "visit"],
      text: `We are at ${site.address}.`, actions: [{ type: "whatsapp", label: "Message us on WhatsApp" }] },
    { id: "contact", keywords: ["contact", "reach", "call", "number", "whatsapp", "talk", "speak", "message", "email", "get in touch"],
      text: `You can call ${site.phones[0].label} or ${site.phones[1].label}, message us on WhatsApp, or email ${site.email}.`,
      actions: [{ type: "whatsapp", label: "Chat on WhatsApp" }, { type: "phone", label: `Call ${site.phones[0].label}` }] },
    { id: "services", keywords: ["service", "services", "offer", "do you do", "what do you", "help with", "install", "installation", "solutions"],
      text: `We offer:\n${services.map((s) => `• ${s.title}`).join("\n")}`,
      actions: [{ type: "link", label: "See our services", href: "/services" }] },
    { id: "hello", keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "thanks", "thank you"],
      text: "Hello! You can tap one of the questions above, or type your own." },
  ] satisfies AssistantAnswer[],

  fallback: {
    id: "fallback", keywords: [],
    text: "I'm not sure about that one. Please send us a message on WhatsApp and a person from our team will help you.",
    actions: [{ type: "whatsapp", label: "Ask on WhatsApp" }],
  } satisfies AssistantAnswer,
};

/** Pick the best answer for a typed question by counting keyword matches (whole words only). */
export function findAnswer(question: string): AssistantAnswer {
  const text = ` ${question.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, " ").replace(/\s+/g, " ").trim()} `;
  let best: AssistantAnswer | null = null;
  let bestScore = 0;
  for (const a of assistant.answers) {
    let score = 0;
    for (const k of a.keywords) if (text.includes(` ${k} `) || text.includes(` ${k}s `)) score += k.includes(" ") ? 2 : 1;
    if (a.id === "hello" && score > 0) score = 0.5;
    if (score > bestScore) { best = a; bestScore = score; }
  }
  return best ?? assistant.fallback;
}
