import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

type LegalPageProps = {
  title: string
  intro: string
  action?: ReactNode
  children: ReactNode
}

export function LegalPage({ title, intro, action, children }: LegalPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver al inicio
      </Link>

      <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">WeaVax</p>
      <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">{intro}</p>
      {action && <div className="mt-8">{action}</div>}

      <div className="mt-10 space-y-8 border-t border-border pt-10 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_p]:mt-2 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_li]:pl-1 [&_li]:text-sm [&_li]:leading-relaxed [&_li]:text-muted-foreground [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-4 [&_a]:transition-colors hover:[&_a]:text-brand-cyan">
        {children}
      </div>
    </div>
  )
}
