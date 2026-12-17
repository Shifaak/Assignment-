const hits = new Map<string, number[]>();

export function rateLimit(key: string, { max, windowMs }: { max: number; windowMs: number }) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return { ok: false as const, retryAfter: Math.ceil((recent[0] + windowMs - now) / 1000) };
  }
  hits.set(key, [...recent, now]);
  return { ok: true as const };
}
