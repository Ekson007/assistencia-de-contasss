import { describe, expect, it } from 'vitest';
import { isSecretKey, parseSupabaseEnv } from './env';

// JWT de exemplo (sem valor real): payload {"role":"anon"} e {"role":"service_role"}
const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
const jwt = (role: string) => `eyJhbGciOiJIUzI1NiJ9.${b64({ role })}.assinatura-de-exemplo`;

describe('parseSupabaseEnv', () => {
  it('aceita URL https e chave anon', () => {
    const r = parseSupabaseEnv({ url: 'https://abc.supabase.co', key: jwt('anon') });
    expect(r.status).toBe('ok');
  });

  it('aceita chave publishable', () => {
    const r = parseSupabaseEnv({ url: 'https://abc.supabase.co', key: 'sb_publishable_1234567890abcdef' });
    expect(r.status).toBe('ok');
  });

  it('retorna "missing" quando nada foi preenchido', () => {
    expect(parseSupabaseEnv({}).status).toBe('missing');
    expect(parseSupabaseEnv({ url: '  ', key: '' }).status).toBe('missing');
  });

  it('rejeita chave service_role (JWT)', () => {
    const r = parseSupabaseEnv({ url: 'https://abc.supabase.co', key: jwt('service_role') });
    expect(r.status).toBe('invalid');
  });

  it('rejeita chave sb_secret_', () => {
    const r = parseSupabaseEnv({ url: 'https://abc.supabase.co', key: 'sb_secret_1234567890abcdef' });
    expect(r.status).toBe('invalid');
  });

  it('rejeita URL sem HTTPS fora do localhost', () => {
    const r = parseSupabaseEnv({ url: 'http://abc.supabase.co', key: jwt('anon') });
    expect(r.status).toBe('invalid');
    const local = parseSupabaseEnv({ url: 'http://localhost:54321', key: jwt('anon') });
    expect(local.status).toBe('ok');
  });

  it('rejeita valores incompletos', () => {
    expect(parseSupabaseEnv({ url: 'https://abc.supabase.co' }).status).toBe('invalid');
    expect(parseSupabaseEnv({ url: 'nao-e-url', key: jwt('anon') }).status).toBe('invalid');
  });
});

describe('isSecretKey', () => {
  it('não confunde a chave anon com secreta', () => {
    expect(isSecretKey(jwt('anon'))).toBe(false);
    expect(isSecretKey('texto-qualquer')).toBe(false);
  });
});
