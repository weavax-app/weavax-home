import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000_55%,transparent_100%)]" />
        <div className="absolute left-1/2 top-[-18rem] h-[38rem] w-[68rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.20),transparent)] blur-2xl" />
        <div className="absolute left-[4%] top-[7rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(closest-side,rgba(217,0,255,0.10),transparent)] blur-3xl" />
        <div className="absolute right-[4%] top-[5rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(closest-side,rgba(0,229,255,0.10),transparent)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8 md:pb-28 md:pt-32">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur">
            <span className="relative flex h-1.5 w-1.5">
              <span
                aria-hidden="true"
                className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-50 motion-reduce:animate-none"
              />
              <span
                aria-hidden="true"
                className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan"
              />
            </span>
            Ecosistema de Software • Alto Rendimiento
          </p>

          <h1 className="mt-8 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Sistemas diseñados para la{' '}
            <span className="bg-gradient-to-r from-brand-magenta via-brand-purple to-brand-cyan bg-clip-text text-transparent">
              disciplina y el rendimiento real.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            WeaVax construye la infraestructura operativa y personal que conecta atletas, gimnasios y hábitos de
            alto nivel.
          </p>

          <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <Link
              href="#ecosistema"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
            >
              Conocer productos
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/links"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-6 text-sm font-semibold text-foreground transition-colors hover:border-brand-cyan/50 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
            >
              Ir a Links
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
