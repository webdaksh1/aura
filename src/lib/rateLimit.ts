import { NextRequest } from "next/server";

// Simple In-memory token bucket rate limiter for local development
interface RateLimitBucket {
  tokens: number;
  lastRefill: number;
}

const activeBuckets = new Map<string, RateLimitBucket>();

const LIMIT = 10; // Max 10 requests
const REFILL_RATE = 1; // 1 token per second
const REFILL_INTERVAL = 1000; // Refill check interval (ms)

export function rateLimit(ip: string): { success: boolean; limit: number; remaining: number; reset: number } {
  const now = Date.now();
  let bucket = activeBuckets.get(ip);

  // Initialize bucket if not exists
  if (!bucket) {
    bucket = { tokens: LIMIT, lastRefill: now };
    activeBuckets.set(ip, bucket);
  }

  // Calculate elapsed time and refill tokens
  const elapsed = now - bucket.lastRefill;
  if (elapsed >= REFILL_INTERVAL) {
    const tokensToAdd = Math.floor(elapsed / REFILL_INTERVAL) * REFILL_RATE;
    bucket.tokens = Math.min(LIMIT, bucket.tokens + tokensToAdd);
    bucket.lastRefill = now;
  }

  // Consume token
  if (bucket.tokens >= 1) {
    bucket.tokens -= 1;
    activeBuckets.set(ip, bucket);
    return {
      success: true,
      limit: LIMIT,
      remaining: Math.floor(bucket.tokens),
      reset: Math.max(0, REFILL_INTERVAL - (now - bucket.lastRefill)),
    };
  }

  return {
    success: false,
    limit: LIMIT,
    remaining: 0,
    reset: Math.max(0, REFILL_INTERVAL - (now - bucket.lastRefill)),
  };
}

export function getClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    return xff.split(",")[0].trim();
  }
  return "127.0.0.1";
}
