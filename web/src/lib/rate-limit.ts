import { env } from '@/lib/env';

export interface RateLimitContext {
  key: string;
  window: string;
  max: number;
}

export interface RateLimitAdapter {
  isLimited(ctx: RateLimitContext, identifier: string): Promise<boolean>;
}

const memoryStore = new Map<string, { count: number; resetAt: number }>();

const memoryAdapter: RateLimitAdapter = {
  async isLimited(ctx, identifier) {
    const now = Date.now();
    const windowMs = parseWindow(ctx.window);
    const record = memoryStore.get(identifier);
    if (!record || now > record.resetAt) {
      memoryStore.set(identifier, { count: 1, resetAt: now + windowMs });
      return false;
    }
    record.count += 1;
    return record.count > ctx.max;
  },
};

function parseWindow(window: string): number {
  const units: Record<string, number> = {
    s: 1000,
    m: 60_000,
    h: 3_600_000,
    d: 86_400_000,
  };
  const match = window.match(/^(\d+)([smhd])$/);
  if (!match) throw new Error(`Invalid rate-limit window: ${window}`);
  return Number(match[1]) * units[match[2]];
}

const adapter: RateLimitAdapter = memoryAdapter;

export async function rateLimit(ctx: RateLimitContext, identifier: string): Promise<boolean> {
  return adapter.isLimited(ctx, identifier);
}

export function getClientIdentifier(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  const ip = forwarded?.split(',')[0]?.trim() ?? 'unknown';
  return ip;
}

// In-memory store resets on every deploy and is shared across serverless instances only
// within the same instance — do not use it in production.
if (env.RATE_LIMIT_REDIS_URL) {
  // Future: wire Redis-backed adapter here.
}
