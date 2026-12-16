import { autoReplyEmail, enquiryEmail, enquiryReplyTo } from "@/lib/contact-email";
import { autoReplyEnabled, claimAutoReply, limitSubmissions } from "@/lib/contact-limits";
import { clientIp, jsonError } from "@/lib/rate-limit";
import { validate, type ContactValues } from "@/lib/validate";

/** Requests bigger than this are refused. */
const MAX_BYTES = 10 * 1024;
/** A person needs longer than this to fill in the form. */
const MIN_FILL_MS = 3000;
/** Submissions allowed per IP address in each window. */
const PER_IP = 3;
const IP_WINDOW_SEC = 10 * 60;
/** Automatic replies allowed per email address in each window. */
const REPLY_WINDOW_SEC = 60 * 60;

/**
 * Contact form: checks the message and emails it to the business with Resend,
 * then (if switched on) sends the visitor an automatic reply.
 * The message is not stored. Message text and email addresses are never logged.
 *
 * Settings (.env.local, and Vercel > Settings > Environment Variables):
 *   RESEND_API_KEY      from resend.com
 *   CONTACT_TO_EMAIL    where the enquiries go, e.g. info@shieldwavetech.org
 *   CONTACT_FROM        e.g. "Shieldwave Technologies <info@shieldwavetech.org>" (domain verified in Resend)
 *   CONTACT_AUTOREPLY   "true" to send the visitor a confirmation email (optional)
 */
async function sendMail(apiKey: string, mail: Record<string, unknown>) {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(mail),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok ? null : `http_${res.status}`;
  } catch (err) {
    return err instanceof Error ? err.name : "unknown";
  }
}

export async function POST(req: Request) {
  // Only accept requests from our own pages.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && URL.parse(origin)?.host !== host) return jsonError(403, "bad_origin", "This request is not allowed.");

  const tooBig = () => jsonError(413, "too_large", "That message is too big.");
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) return tooBig();
  const raw = await req.text();
  if (Buffer.byteLength(raw) > MAX_BYTES) return tooBig();

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonError(400, "bad_request", "We could not read that request.");
  }

  // Tells the form whether to mention the confirmation email.
  const confirm = autoReplyEnabled();

  // Honeypot: people never see this field. Pretend it worked and send nothing.
  if (body.company) return Response.json({ ok: true, confirm });

  if (typeof body.elapsedMs !== "number" || body.elapsedMs < MIN_FILL_MS) {
    return jsonError(400, "too_fast", "That was quick. Please wait a few seconds and send it again.");
  }

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string) : "");
  const enquiry: ContactValues = { name: str("name").trim(), phone: str("phone").trim(), email: str("email").trim(), service: str("service"), message: str("message").trim() };
  const fields = validate(enquiry);
  if (Object.keys(fields).length) {
    return Response.json({ error: { code: "invalid", message: "Please check the highlighted fields.", fields } }, { status: 400 });
  }

  const limit = await limitSubmissions(clientIp(req), PER_IP, IP_WINDOW_SEC);
  if (!limit.ok) {
    return jsonError(429, "rate_limited", "You have sent several messages already. Please try again later.", { "Retry-After": String(limit.retryAfter) });
  }

  const { RESEND_API_KEY, CONTACT_FROM } = process.env;
  const to = process.env.CONTACT_TO_EMAIL ?? process.env.CONTACT_TO;
  const failed = () => jsonError(502, "send_failed", "We could not send your message. Please try again.");
  if (!RESEND_API_KEY || !to || !CONTACT_FROM) {
    console.error("contact email failed: not_configured");
    return failed();
  }

  // 1) The enquiry to the business. Reply-To is the visitor, so a reply from Gmail goes to them.
  const { subject, text, html } = enquiryEmail(enquiry, new Date());
  const sentError = await sendMail(RESEND_API_KEY, { from: CONTACT_FROM, to: [to], reply_to: enquiryReplyTo(enquiry), subject, text, html });
  if (sentError) {
    console.error("contact email failed:", sentError);
    return failed(); // no automatic reply when the enquiry did not go
  }

  // 2) The automatic reply, only after the enquiry went, and at most once per address per hour.
  // The enquiry has arrived, so a failure here is logged but never shown to the visitor.
  if (confirm && (await claimAutoReply(enquiry.email, REPLY_WINDOW_SEC))) {
    const reply = autoReplyEmail(enquiry.service, enquiry.name);
    const replyError = await sendMail(RESEND_API_KEY, {
      from: CONTACT_FROM,
      to: [enquiry.email],
      reply_to: to, // a reply from the visitor reaches the business
      headers: { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" }, // stop mail loops
      ...reply,
    });
    if (replyError) console.error("contact auto-reply failed:", replyError);
  }

  return Response.json({ ok: true, confirm });
}
