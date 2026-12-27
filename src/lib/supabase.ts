export interface SupabaseConnectionStatus {
  isConfigured: boolean;
  hasUrl: boolean;
  hasAnonKey: boolean;
  mode: 'supabase' | 'provisional';
}

function readPublicEnv(key: 'VITE_SUPABASE_URL' | 'VITE_SUPABASE_ANON_KEY'): string {
  const metaEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
  const value = metaEnv?.[key];
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Inspecção segura das variáveis públicas de ambiente para o Supabase.
 * Nunca utiliza chaves privadas (service_role) no frontend.
 */
export function getSupabaseStatus(): SupabaseConnectionStatus {
  const url = readPublicEnv('VITE_SUPABASE_URL');
  const anonKey = readPublicEnv('VITE_SUPABASE_ANON_KEY');
  const hasUrl = Boolean(url);
  const hasAnonKey = Boolean(anonKey);
  const isConfigured = hasUrl && hasAnonKey;

  return {
    isConfigured,
    hasUrl,
    hasAnonKey,
    mode: isConfigured ? 'supabase' : 'provisional',
  };
}
