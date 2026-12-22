import Image from 'next/image'
import Link from 'next/link'
import { Mail } from 'lucide-react'
import { footerLinks, siteConfig } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 pb-28 pt-12 sm:px-8 md:pt-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Image src="/brand/weavax.png" alt="" width={512} height={512} className="h-7 w-7 object-contain" />
              <span className="text-base font-bold tracking-tight text-foreground">WeaVax</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{siteConfig.tagline}</p>
          </div>

          <div className="md:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Soporte</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-flex items-center gap-2 rounded-md text-sm font-medium text-foreground transition-colors hover:text-brand-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Mail className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              {siteConfig.email}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Enlaces del pie de página" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-muted-foreground">© 2026 WeaVax. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
