const pillars = [
  {
    index: '01',
    title: 'Offline-First',
    description:
      'El entrenamiento y la operación diaria no pueden depender de una conexión perfecta. Los datos viven primero en tu dispositivo y se sincronizan en segundo plano.',
    accentClass: 'text-[#06B6D4]',
  },
  {
    index: '02',
    title: 'Sin ruido ni anuncios',
    description:
      'Software directo al punto. Sin publicidad invasiva, sin pantallas saturadas y con métricas claras para tomar decisiones reales.',
    accentClass: 'text-[#8B5CF6]',
  },
  {
    index: '03',
    title: 'Sistemas conectados',
    description:
      'Core, Manager y Club no son apps aisladas; comparten una misma base arquitectónica para que atletas y gimnasios trabajen en sintonía.',
    accentClass: 'text-[#06B6D4]',
  },
] as const

export function AboutEcosystem() {
  return (
    <section
      id="que-es-weavax"
      className="relative scroll-mt-16 border-t border-border/60 bg-background py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#06B6D4]">
            EL ECOSISTEMA
          </p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Infraestructura diseñada para durar.
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
            WeaVax es un ecosistema de software creado en Bolivia para unificar lo que antes estaba disperso: el control
            operativo de un gimnasio, el rendimiento diario del atleta y la comunidad que los conecta.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-[#8B5CF6]/50"
            >
              <span className={`text-xs font-semibold tracking-wider tabular-nums ${pillar.accentClass}`}>
                {pillar.index}
              </span>
              <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground">{pillar.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
