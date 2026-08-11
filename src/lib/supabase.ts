import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** Protocolo deep link de la app Tauri (sin `://`). */
export const DESKTOP_PROTOCOL =
  (import.meta.env.VITE_DESKTOP_PROTOCOL as string | undefined)?.replace(/:\/\/$/, '') ||
  'cbrider'

let client: SupabaseClient | null = null

/**
 * Cliente Supabase opcional. Solo se crea si las variables están definidas.
 * Las páginas puente no lo necesitan para el deep link, pero queda listo
 * por si amplías el flujo (exchangeCodeForSession, etc.).
 */
export function getSupabase(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) return null
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        detectSessionInUrl: true,
        flowType: 'pkce',
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  }
  return client
}

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey)
}
