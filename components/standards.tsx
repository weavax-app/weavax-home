import { Layers, ShieldCheck, Zap } from 'lucide-react'

const standards = [
  {
    title: 'Arquitectura Offline-First',
    description: 'Velocidad inmediata y sincronización segura en tiempo real.',
    icon: Zap,
    iconClass: 'text-brand-cyan',
  },
  {
    title: 'Privacidad y Aislamiento',
    description: 'Control estricto de datos bajo estándares de seguridad Google Cloud y Firebase.',
    icon: ShieldCheck,
    iconClass: 'text-brand-purple',
  },
  {
    title: 'Diseño Sin Fricción',
    description: 'Cero anuncios invasivos; software pensado para la operación real del día a día.',
    icon: Layers,
    iconClass: 'text-brand-magenta',
  },
]

export function Standards() {
  return (
    <section
      id="estandares"
      className="relative scroll-mt-16 border-t border-border/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div id="arquitectura" aria-hidden="true" className="scroll-mt-24" />
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-purple">Estándares</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Ingeniería y privacidad por diseño.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Construimos sobre bases técnicas verificables, no sobre promesas de marketing.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
          {standards.map((standard) => {
            const Icon = standard.icon
            return (
              <div key={standard.title} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card">
                  <Icon className={`h-5 w-5 ${standard.iconClass}`} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">{standard.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{standard.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
