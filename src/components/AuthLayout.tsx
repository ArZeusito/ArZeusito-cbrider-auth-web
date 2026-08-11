import type { ReactNode } from 'react'

interface AuthLayoutProps {
  children: ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center bg-[#0e0e11] px-5 py-12">
      <main className="relative z-10 w-full max-w-md">{children}</main>

      <footer className="animate-fade-up-delay-3 relative z-10 mt-12 text-center text-xs text-zinc-600">
        Autenticación segura · CB Rider APP
      </footer>
    </div>
  )
}
