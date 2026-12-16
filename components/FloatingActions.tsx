"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { assistant, findAnswer, whatsappHref, type AssistantAction, type AssistantAnswer } from "@/lib/assistant";
import { site } from "@/lib/content";
import Icon from "./Icon";

/** Round buttons on the right: back to top (after 600px), WhatsApp and chat. The open chat fills the screen on phones. */
export default function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ChatPanel open={open} setOpen={setOpen} />
      <div className={`fab-col ${open ? "chat-open" : ""}`}>
        {showTop && !open && (
          <button type="button" className="fab top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>
            <span style={{ display: "inline-flex", transform: "rotate(-90deg)" }}><Icon name="arrow" size={20} /></span>
          </button>
        )}
        <button type="button" data-chat-toggle className="fab chat-fab" aria-expanded={open} aria-haspopup="dialog" aria-label="Chat with us" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "chat"} size={22} />
        </button>
      </div>
    </>
  );
}

type Message = { id: number; from: "bot" | "user"; text: string; actions?: AssistantAction[] };

function ChatPanel({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "bot", text: assistant.greeting },
    { id: 1, from: "bot", text: assistant.intro },
  ]);

  const focusToggle = () => requestAnimationFrame(() => document.querySelector<HTMLElement>("[data-chat-toggle]")?.focus());
  const close = () => { setOpen(false); focusToggle(); };

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(t); document.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open]);

  function ask(question: string, answer: AssistantAnswer) {
    const q = question.trim();
    if (!q || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text: q }]);
    setTyping(true);
    window.setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: "bot", text: answer.text, actions: answer.actions }]);
      setTyping(false);
    }, 450);
  }
  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    ask(input, findAnswer(input));
    setInput("");
  }

  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-labelledby={titleId} className="chat">
      <div className="chat-head">
        <span className="chat-av"><Icon name="chat" size={20} /></span>
        <div><h2 id={titleId}>{assistant.name}</h2><p>{assistant.label} · not a person</p></div>
        <button type="button" onClick={close} aria-label="Close chat">×</button>
      </div>
      <div ref={listRef} role="log" aria-live="polite" aria-label="Chat messages" className="chat-log">
        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.from}`}>
            <div className="bubble">
              <span className="sr">{m.from === "user" ? "You: " : `${assistant.name}: `}</span>
              {m.text}
              {m.actions && m.actions.length > 0 && (
                <div className="acts">{m.actions.map((a) => <ActionButton key={a.label} action={a} onNavigate={() => setOpen(false)} />)}</div>
              )}
            </div>
          </div>
        ))}
        {typing && <div className="msg bot" aria-hidden="true"><div className="bubble dots"><i /><i /><i /></div></div>}
      </div>
      <ul className="quick">
        {assistant.quickQuestions.map((q) => {
          const answer = assistant.answers.find((a) => a.id === q.answer) ?? assistant.fallback;
          return <li key={q.label}><button type="button" disabled={typing} onClick={() => ask(q.label, answer)}>{q.label}</button></li>;
        })}
      </ul>
      <form onSubmit={onSubmit} className="chat-form">
        <div>
          <label htmlFor={`${titleId}-in`} className="sr">Your question</label>
          <input ref={inputRef} id={`${titleId}-in`} value={input} onChange={(e) => setInput(e.target.value)} maxLength={200} autoComplete="off" placeholder={assistant.placeholder} />
          <button type="submit" disabled={!input.trim() || typing}><Icon name="arrow" size={20} /><span className="sr">Send</span></button>
        </div>
        <p>{assistant.privacyNote}</p>
      </form>
    </div>
  );
}

function ActionButton({ action, onNavigate }: { action: AssistantAction; onNavigate: () => void }) {
  if (action.type === "whatsapp") return <a className="act primary" href={whatsappHref(action.message)} target="_blank" rel="noopener noreferrer">{action.label}<span className="sr"> (opens in a new tab)</span></a>;
  if (action.type === "phone") return <a className="act" href={site.phones[0].href}>{action.label}</a>;
  return <Link className="act" href={action.href} onClick={onNavigate}>{action.label} →</Link>;
}
