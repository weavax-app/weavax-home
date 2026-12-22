import { ArrowUpRight } from 'lucide-react'
import { MANAGER_APP_URL, SUPPORT_WHATSAPP_URL } from '@/lib/site'

const supportCtaClass =
  'inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:w-auto'

const appCtaClass =
  'inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-background/50 px-6 text-sm font-semibold text-foreground transition-colors hover:border-brand-purple/60 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:w-auto'

export function ManagerCta() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-card px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-purple/70 to-transparent" />
            <div className="absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.22),transparent)] blur-2xl" />
            <div className="absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,229,255,0.14),transparent)] blur-2xl" />
          </div>

          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">Soporte y migración</p>
            <h2 className="mt-3 text-balance text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl md:text-4xl">
              ¿Tienes dudas o quieres migrar la lista de tu gimnasio?
            </h2>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              Te ayudamos a pasar tus socios, planes y cobros a WeaVax Manager. Escríbenos y te acompañamos en el
              arranque.
            </p>
          </div>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={SUPPORT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={supportCtaClass}>
              Hablar con soporte
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={MANAGER_APP_URL} target="_blank" rel="noopener noreferrer" className={appCtaClass}>
              Abrir WeaVax Manager
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
