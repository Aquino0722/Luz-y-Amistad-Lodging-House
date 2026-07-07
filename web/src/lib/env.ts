import { z } from 'zod';

const envSchema = z.object({
  // Public (shape-validated; not secret)
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20),
  NEXT_PUBLIC_SITE_URL: z.string().url().default('http://localhost:3000'),

  // Server-only (secret; must never reach the client)
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20),
  IDEMPOTENCY_SALT: z.string().min(32),

  // Optional adapters (validated only when present; empty strings are treated as unset)
  ANALYTICS_PROVIDER_SECRET: z.preprocess(
    (v) => (v === '' ? undefined : v),
    z.string().min(1).optional(),
  ),
  RATE_LIMIT_REDIS_URL: z.preprocess(
    (v) => (v === '' ? undefined : v),
    z.string().url().optional(),
  ),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const messages = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`);
  console.error('❌ Invalid environment variables:', messages.join('\n'));
  process.exit(1);
}

export const env = parsed.data;

export type PublicEnv = Pick<
  typeof env,
  'NEXT_PUBLIC_SUPABASE_URL' | 'NEXT_PUBLIC_SUPABASE_ANON_KEY' | 'NEXT_PUBLIC_SITE_URL'
>;
