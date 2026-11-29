/**
 * Fixed-window, in-memory rate limiter. Enough for a single container; the
 * counts reset when the process restarts.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return function check(key: string, now = Date.now()): { allowed: boolean; retryAfterMs: number } {
    // Drop expired entries now and then so the map cannot grow without bound.
    if (hits.size > 1000) {
      for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
    }
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, retryAfterMs: 0 };
    }
    if (entry.count >= limit) return { allowed: false, retryAfterMs: entry.resetAt - now };
    entry.count++;
    return { allowed: true, retryAfterMs: 0 };
  };
}
