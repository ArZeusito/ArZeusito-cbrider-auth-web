import { EnvelopeIcon, ShieldExclamationIcon } from '@heroicons/react/24/outline'
import AuthLayout from '../components/AuthLayout'

export default function VerifyEmailPage() {
  return (
    <AuthLayout>
      <section className="text-center">
        <h1 className="animate-fade-up font-display text-2xl font-extrabold leading-tight tracking-tight text-[#ef4444] sm:text-[1.75rem]">
          ¡Te hemos enviado un correo de verificación!
        </h1>

        <p className="animate-fade-up-delay-1 mt-4 text-base leading-relaxed text-zinc-400">
          Revisa tu bandeja de entrada y confirma tu cuenta para continuar en{' '}
          <span className="font-medium text-zinc-100">CB Rider</span>.
        </p>

        <ul className="animate-fade-up-delay-2 mt-8 space-y-3 text-left">
          <li className="flex items-start gap-3.5 rounded-xl border border-zinc-800 bg-[#1e1e24] px-4 py-3.5">
            <EnvelopeIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#ef4444]" aria-hidden />
            <span className="text-sm leading-relaxed text-zinc-300">
              Abre el correo de <strong className="font-medium text-white">CB Rider</strong> y
              pulsa el enlace de verificación.
            </span>
          </li>
          <li className="flex items-start gap-3.5 rounded-xl border border-zinc-800 bg-[#1e1e24] px-4 py-3.5">
            <ShieldExclamationIcon
              className="mt-0.5 h-5 w-5 shrink-0 text-[#ef4444]"
              aria-hidden
            />
            <span className="text-sm leading-relaxed text-zinc-300">
              Si no lo ves, mira también en{' '}
              <strong className="font-medium text-white">spam</strong> o correo no deseado.
            </span>
          </li>
        </ul>

        <p className="animate-fade-up-delay-3 mt-6 text-sm italic text-zinc-500">
          Puedes cerrar esta pestaña temporalmente si lo deseas
        </p>
      </section>
    </AuthLayout>
  )
}
