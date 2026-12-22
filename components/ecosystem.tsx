import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { products } from '@/lib/site'

const cardLinkClass =
  'mt-8 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background/50 text-sm font-medium text-foreground transition-colors group-hover:border-brand-purple/60 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card'

export function Ecosystem() {
  return (
    <section
      id="ecosistema"
      className="relative scroll-mt-16 border-t border-border/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">Ecosistema</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Tres sistemas, un mismo estándar.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Cada producto resuelve una capa distinta de la operación. Todos comparten arquitectura, identidad y
            disciplina de diseño.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.name}
              className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-brand-purple/60 hover:shadow-[0_24px_70px_-40px_rgba(139,92,246,0.65)]"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-border/80 bg-background/50">
                <Image
                  src={product.logo}
                  alt={`Logotipo de ${product.name}`}
                  width={1024}
                  height={1024}
                  className="h-12 w-12 object-contain"
                />
              </div>

              <p className="mt-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${product.dotClass}`} />
                <span className="md:flex md:min-h-8 md:items-center">{product.tag}</span>
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-foreground">{product.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

              {product.external ? (
                <a href={product.href} target="_blank" rel="noopener noreferrer" className={cardLinkClass}>
                  {product.ctaLabel}
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <Link href={product.href} className={cardLinkClass}>
                  {product.ctaLabel}
                  <ArrowRight
                    className="h-4 w-4 text-muted-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
