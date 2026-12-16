/**
 * Simple in-memory rate limiter (sliding window) and small helpers for the API route.
 * Memory is per server instance. On Vercel the contact form also uses the shared
 * store in lib/limit-store.ts when one is set, so limits hold across instances.
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return { ok: false as const, retryAfter: Math.ceil((windowMs - (now - recent[0])) / 1000) };
  }
  recent.push(now);
  hits.set(key, recent);
  // Occasional cleanup so the map does not grow forever.
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return { ok: true as const };
}

export function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

/** Standard JSON error reply. */
export function jsonError(status: number, code: string, message: string, extraHeaders?: Record<string, string>) {
  return Response.json({ error: { code, message } }, { status, headers: extraHeaders });
}
