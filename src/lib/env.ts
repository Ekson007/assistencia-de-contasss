import { z } from 'zod';

export type SupabaseEnv =
  | { status: 'ok'; url: string; key: string }
  | { status: 'missing' }
  | { status: 'invalid'; reason: string };

const schema = z.object({
  url: z.string().url(),
  key: z.string().min(20),
});

function decodeJwtRole(token: string): string | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    const payload = JSON.parse(atob(padded)) as { role?: unknown };
    return typeof payload.role === 'string' ? payload.role : null;
  } catch {
    return null;
  }
}

/** Detecta chaves que NUNCA podem ir para o front-end. */
export function isSecretKey(key: string): boolean {
  return key.startsWith('sb_secret_') || decodeJwtRole(key) === 'service_role';
}

export function parseSupabaseEnv(raw: { url?: string; key?: string }): SupabaseEnv {
  const url = raw.url?.trim();
  const key = raw.key?.trim();
  if (!url && !key) return { status: 'missing' };

  const parsed = schema.safeParse({ url, key });
  if (!parsed.success) {
    return {
      status: 'invalid',
      reason: 'VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY estão incompletas ou malformadas.',
    };
  }
  if (isSecretKey(parsed.data.key)) {
    return {
      status: 'invalid',
      reason:
        'Foi detectada uma chave SECRETA (service_role / sb_secret_). Ela nunca pode ir no front-end. Use a chave anon/publishable.',
    };
  }
  const isHttps = parsed.data.url.startsWith('https://');
  const isLocal = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/.test(parsed.data.url);
  if (!isHttps && !isLocal) {
    return { status: 'invalid', reason: 'VITE_SUPABASE_URL precisa usar HTTPS.' };
  }
  return { status: 'ok', url: parsed.data.url, key: parsed.data.key };
}

export const supabaseEnv: SupabaseEnv = parseSupabaseEnv({
  url: import.meta.env.VITE_SUPABASE_URL,
  key: import.meta.env.VITE_SUPABASE_ANON_KEY,
});
