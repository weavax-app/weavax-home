import { MessageCircle, QrCode, UserPlus, Wallet } from 'lucide-react'

const features = [
  {
    title: 'Alta Rápida Sin Correo',
    description: 'Registra socios en segundos solo con nombre, WhatsApp, plan y método de pago.',
    Icon: UserPlus,
    iconClass: 'border-brand-cyan/25 bg-brand-cyan/10 text-brand-cyan',
  },
  {
    title: 'Check-in Híbrido',
    description: 'Escáner QR y búsqueda instantánea por nombre o teléfono en puerta.',
    Icon: QrCode,
    iconClass: 'border-brand-purple/30 bg-brand-purple/10 text-brand-purple',
  },
  {
    title: 'Caja Diaria Desglosada',
    description: 'Separa exactamente Efectivo, QR bancario y Tarjeta por turno.',
    Icon: Wallet,
    iconClass: 'border-brand-magenta/25 bg-brand-magenta/10 text-brand-magenta',
  },
  {
    title: 'Alertas por WhatsApp',
    description: 'Recordatorios de vencimiento en 1 clic sin pagar APIs externas.',
    Icon: MessageCircle,
    iconClass: 'border-brand-teal/25 bg-brand-teal/10 text-brand-teal',
  },
]

export function ManagerFeatures() {
  return (
    <section id="funciones" className="relative scroll-mt-20 border-b border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">Bloques clave</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Recepción, puerta y caja en un mismo lugar.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Cuatro piezas pensadas para que tu equipo atienda más rápido, cobre con claridad y retenga a tus socios.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {features.map(({ title, description, Icon, iconClass }) => (
            <article key={title} className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 sm:p-7">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${iconClass}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-lg font-bold tracking-tight text-foreground sm:text-xl">{title}</h3>
              <p className="mt-2.5 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
