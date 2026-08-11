import { DESKTOP_PROTOCOL } from './supabase'

/** Parámetros de auth que pueden venir en query o en el hash de Supabase. */
const AUTH_PARAM_KEYS = [
  'code',
  'access_token',
  'refresh_token',
  'expires_in',
  'expires_at',
  'token_type',
  'type',
  'provider',
  'provider_token',
  'provider_refresh_token',
  'error',
  'error_code',
  'error_description',
] as const

export type AuthParams = Partial<Record<(typeof AUTH_PARAM_KEYS)[number], string>>

/**
 * Extrae parámetros de autenticación desde search (?code=) y hash (#access_token=).
 * Cubría PKCE (query) y flujos implícitos / magic links (hash).
 */
export function extractAuthParams(search: string, hash: string): AuthParams {
  const params: AuthParams = {}
  const fromSearch = new URLSearchParams(search)
  const fromHash = new URLSearchParams(hash.startsWith('#') ? hash.slice(1) : hash)

  for (const key of AUTH_PARAM_KEYS) {
    const value = fromSearch.get(key) ?? fromHash.get(key)
    if (value) params[key] = value
  }

  return params
}

/** Construye el deep link hacia la app de escritorio. */
export function buildDesktopDeepLink(
  path = '/auth/callback',
  params: AuthParams | URLSearchParams | Record<string, string> = {},
): string {
  const qs =
    params instanceof URLSearchParams
      ? params
      : new URLSearchParams(
          Object.entries(params).filter(([, v]) => v != null && v !== '') as [string, string][],
        )

  const query = qs.toString()
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path
  return `${DESKTOP_PROTOCOL}://${normalizedPath}${query ? `?${query}` : ''}`
}

/**
 * Intenta abrir el deep link de forma silenciosa (iframe oculto).
 * Más permisivo que `window.location` en algunos navegadores al no navegar la pestaña.
 */
export function openDesktopDeepLinkSilent(deepLink: string): void {
  const iframe = document.createElement('iframe')
  iframe.style.display = 'none'
  iframe.src = deepLink
  document.body.appendChild(iframe)
  window.setTimeout(() => {
    iframe.remove()
  }, 2000)
}

/** Abre el deep link de forma explícita (clic del usuario / fallback). */
export function openDesktopDeepLink(deepLink: string): void {
  window.location.href = deepLink
}

export function hasAuthPayload(params: AuthParams): boolean {
  return Boolean(params.code || params.access_token || params.error)
}
