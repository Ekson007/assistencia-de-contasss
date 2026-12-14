import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { supabaseEnv } from './env';

/**
 * Cliente do Supabase. É `null` quando o projeto ainda não foi configurado
 * (ou quando as variáveis são inválidas). Só a chave pública entra aqui;
 * a proteção dos dados é feita por RLS no banco (Etapa 3).
 */
export const supabase: SupabaseClient | null =
  supabaseEnv.status === 'ok'
    ? createClient(supabaseEnv.url, supabaseEnv.key, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
      })
    : null;

export const isSupabaseConfigured = supabase !== null;

export function requireSupabase(): SupabaseClient {
  if (!supabase) {
    throw new Error('Supabase não configurado. Preencha o arquivo .env.local.');
  }
  return supabase;
}
