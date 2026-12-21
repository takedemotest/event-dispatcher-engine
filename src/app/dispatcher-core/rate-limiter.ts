import type { ConsumeResult, TokenBucketConfig } from './types';

export function createTokenBucket(config: TokenBucketConfig = {}): (cost?: number) => ConsumeResult {
  const capacity = Math.max(1, config.capacity ?? 5);
  const refillPerSec = Math.max(0.1, config.refillPerSec ?? 5);

  let tokens = capacity;
  let lastRefill = Date.now();

  function refill(): void {
    const now = Date.now();
    const elapsedSec = (now - lastRefill) / 1000;
    if (elapsedSec > 0) {
      tokens = Math.min(capacity, tokens + elapsedSec * refillPerSec);
      lastRefill = now;
    }
  }

  return function consume(cost = 1): ConsumeResult {
    refill();
    const needed = Math.max(1, cost);

    if (tokens >= needed) {
      tokens -= needed;
      return { allowed: true, waitMs: 0 };
    }

    const deficit = needed - tokens;
    const waitMs = Math.ceil((deficit / refillPerSec) * 1000);
    return { allowed: false, waitMs };
  };
}