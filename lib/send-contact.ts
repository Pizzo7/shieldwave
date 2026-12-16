import type { ContactErrors, ContactValues } from "./validate";

export type SendResult =
  | { status: "ok"; confirm: boolean }
  | { status: "fields"; errors: ContactErrors }
  | { status: "fail"; message: string };

const PLAIN = "We could not send your message. Please try again.";

/** Sends the form to /api/contact. `elapsedMs` is how long the person took to fill it in (a simple bot check). */
export async function sendContact(values: ContactValues, honeypot: string, elapsedMs: number): Promise<SendResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, company: honeypot, elapsedMs }),
      signal: AbortSignal.timeout(20_000),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok) return { status: "ok", confirm: !!data.confirm };
    if (data?.error?.fields) return { status: "fields", errors: data.error.fields as ContactErrors };
    // "Slow down" messages are worth showing as they are; anything else gets the plain one.
    const show = res.status === 429 || data?.error?.code === "too_fast";
    return { status: "fail", message: show && data?.error?.message ? String(data.error.message) : PLAIN };
  } catch {
    return { status: "fail", message: PLAIN };
  }
}
