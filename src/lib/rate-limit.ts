// Fixed-window rate limiter.
//
// Caveat worth knowing before relying on it: this counts in process memory, so
// on Vercel every serverless instance keeps its own tally and a cold start
// resets it. It raises the cost of casual spam; it is not a hard quota. The
// hard limit belongs at the edge (Vercel Firewall / WAF rate limiting).

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RateLimiter {
  check(key: string): RateLimitResult;
}

interface Options {
  limit: number;
  windowMs: number;
  now?: () => number;
}

export function createRateLimiter({ limit, windowMs, now = Date.now }: Options): RateLimiter {
  const hits = new Map<string, number[]>();
  let lastPrune = 0;

  function prune(t: number) {
    if (t - lastPrune < windowMs) return;
    lastPrune = t;
    for (const [key, stamps] of hits) {
      const keep = stamps.filter((s) => t - s < windowMs);
      if (keep.length) hits.set(key, keep);
      else hits.delete(key);
    }
  }

  return {
    check(key: string): RateLimitResult {
      const t = now();
      prune(t);

      const recent = (hits.get(key) ?? []).filter((s) => t - s < windowMs);
      if (recent.length >= limit) {
        const oldest = recent[0];
        const waitMs = windowMs - (t - oldest);
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds: Math.max(1, Math.ceil(waitMs / 1000)),
        };
      }

      recent.push(t);
      hits.set(key, recent);
      return { allowed: true, remaining: Math.max(0, limit - recent.length), retryAfterSeconds: 0 };
    },
  };
}
