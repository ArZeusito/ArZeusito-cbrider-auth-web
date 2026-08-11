import { useEffect, useMemo, useState } from 'react'
import AuthLayout from '../components/AuthLayout'
import {
  buildDesktopDeepLink,
  extractAuthParams,
  hasAuthPayload,
  openDesktopDeepLink,
  openDesktopDeepLinkSilent,
} from '../lib/deepLink'

type CallbackStatus = 'redirecting' | 'ready' | 'error'

export default function DesktopCallbackPage() {
  const authParams = useMemo(
    () => extractAuthParams(window.location.search, window.location.hash),
    [],
  )

  const deepLink = useMemo(
    () => buildDesktopDeepLink('/auth/callback', authParams),
    [authParams],
  )

  const isError = Boolean(authParams.error)
  const title = isError
    ? 'No se pudo completar la autenticación'
    : authParams.type === 'signup' || authParams.type === 'email'
      ? 'Cuenta verificada correctamente'
      : '¡Autenticación completada con éxito!'

  const [status, setStatus] = useState<CallbackStatus>(() =>
    isError ? 'error' : hasAuthPayload(authParams) ? 'redirecting' : 'ready',
  )

  useEffect(() => {
    if (isError || !hasAuthPayload(authParams)) return

    openDesktopDeepLinkSilent(deepLink)

    const timer = window.setTimeout(() => {
      setStatus('ready')
    }, 1200)

    return () => window.clearTimeout(timer)
  }, [authParams, deepLink, isError])

  const handleOpenApp = () => {
    openDesktopDeepLink(deepLink)
  }

  return (
    <AuthLayout>
      <section className="text-center">
        <h1 className="animate-fade-up font-display text-2xl font-bold leading-tight tracking-tight text-[#f4f4f5] sm:text-[1.75rem]">
          {title}
        </h1>

        <p className="animate-fade-up-delay-1 mt-4 text-base leading-relaxed text-[#c4c4cc]">
          {isError ? (
            <>
              {authParams.error_description?.replace(/\+/g, ' ') ||
                'Ha ocurrido un problema al validar tu sesión.'}{' '}
              Vuelve a intentarlo desde la aplicación.
            </>
          ) : status === 'redirecting' ? (
            <>
              Estamos abriendo <span className="font-medium text-[#f4f4f5]">CB Rider</span> en tu
              escritorio…
            </>
          ) : (
            <>Ya puedes volver a la aplicación. Si no se abre sola, usa el botón de abajo.</>
          )}
        </p>

        {!isError && (
          <div className="animate-fade-up-delay-2 mt-10">
            <button
              type="button"
              onClick={handleOpenApp}
              className="group relative w-full overflow-hidden rounded-2xl bg-[#ef4444] px-6 py-4 font-display text-lg font-bold tracking-wide text-white shadow-[0_12px_32px_rgba(239,68,68,0.35)] transition duration-200 hover:bg-[#dc2626] hover:shadow-[0_16px_40px_rgba(239,68,68,0.45)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef4444]"
            >
              <span className="relative z-10 inline-flex items-center justify-center gap-2">
                Abrir CB Rider
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            <p className="mt-4 text-xs text-[#8b8b96]">
              Si el navegador lo pide, permite abrir la aplicación de escritorio.
            </p>
          </div>
        )}

        {isError && (
          <p className="animate-fade-up-delay-2 mt-8 rounded-2xl border border-dashed border-[#2a2a30] bg-[#1a1a1e]/40 px-4 py-3 text-sm text-[#8b8b96]">
            Puedes cerrar esta pestaña y reintentar el inicio de sesión en CB Rider.
          </p>
        )}
      </section>
    </AuthLayout>
  )
}
