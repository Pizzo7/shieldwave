import { createHmac } from "node:crypto";

/**
 * Shared store for the contact form's limits.
 *
 * Upstash Redis over its REST API (free tier, no extra package). Uses the
 * UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN pair if both are set,
 * otherwise the KV_REST_API_URL / KV_REST_API_TOKEN pair that Vercel's Upstash
 * integration adds. The two pairs are never mixed. KV_REST_API_READ_ONLY_TOKEN
 * is deliberately ignored: the counters have to write.
 * With neither pair (local development) counters live in this server's memory.
 *
 * Keys hold keyed hashes or random ids, never an IP address, email address,
 * CV text or message, and every key expires on its own.
 */
export function sharedStore() {
  const pairs = [
    [process.env.UPSTASH_REDIS_REST_URL, process.env.UPSTASH_REDIS_REST_TOKEN],
    [process.env.KV_REST_API_URL, process.env.KV_REST_API_TOKEN],
  ];
  const pair = pairs.find(([url, token]) => url?.trim() && token?.trim());
  return pair ? { url: pair[0]!.trim().replace(/\/+$/, ""), token: pair[1]!.trim() } : null;
}

/** Keyed hash of a value (e.g. an IP address), so the raw value is never stored. */
export const hashKey = (value: string) =>
  createHmac("sha256", sharedStore()?.token ?? "local").update(value).digest("base64url").slice(0, 32);

/** Short, fixed error names only: nothing personal and no secrets in logs. */
export const logStoreError = (err: unknown) => console.error("limit store failed:", err instanceof Error ? err.name : "unknown");

export async function redis(commands: (string | number)[][]) {
  const s = sharedStore()!;
  const res = await fetch(`${s.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${s.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  });
  if (!res.ok) throw Object.assign(new Error(), { name: `http_${res.status}` });
  const data = (await res.json()) as { result?: unknown; error?: string }[];
  if (!Array.isArray(data) || data.some((d) => d.error)) throw Object.assign(new Error(), { name: "command_error" });
  return data.map((d) => d.result);
}
