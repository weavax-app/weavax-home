import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Globe, Mail } from 'lucide-react'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/social-icons'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Links',
  description:
    'Canales oficiales de WeaVax: TikTok, Instagram y Facebook, además del acceso directo a nuestro sitio web.',
  alternates: {
    canonical: '/links',
  },
}

const socialLinks = [
  {
    name: 'TikTok',
    handle: '@weavax_app',
    href: 'https://www.tiktok.com/@weavax_app',
    Icon: TikTokIcon,
  },
  {
    name: 'Instagram',
    handle: '@weavax.app',
    href: 'https://www.instagram.com/weavax.app/',
    Icon: InstagramIcon,
  },
  {
    name: 'Facebook',
    handle: 'WeaVax',
    href: 'https://www.facebook.com/profile.php?id=61594806942503',
    Icon: FacebookIcon,
  },
]

const legalLinks = [
  { label: 'Privacidad', href: '/privacidad/' },
  { label: 'Condiciones', href: '/condiciones/' },
  { label: 'Eliminar cuenta', href: '/eliminar-cuenta' },
]

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

export default function LinksPage() {
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-14rem] h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.18),transparent)] blur-2xl" />
        <div className="absolute left-[6%] top-[6rem] h-[20rem] w-[20rem] rounded-full bg-[radial-gradient(closest-side,rgba(217,0,255,0.08),transparent)] blur-3xl" />
        <div className="absolute right-[6%] top-[6rem] h-[20rem] w-[20rem] rounded-full bg-[radial-gradient(closest-side,rgba(0,229,255,0.08),transparent)] blur-3xl" />
      </div>

      <main className="flex flex-1 flex-col items-center px-5 pb-12 pt-14 sm:px-8 sm:pt-20">
        <div className="flex w-full max-w-md flex-col items-center">
          <Image
            src="/brand/weavax.png"
            alt=""
            width={512}
            height={512}
            priority
            className="h-20 w-20 object-contain drop-shadow-[0_0_28px_rgba(139,92,246,0.28)] sm:h-24 sm:w-24"
          />
          <h1 className="mt-5 text-balance text-center text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            WeaVax
          </h1>
          <p className="mt-2 max-w-sm text-pretty text-center text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            Sistemas diseñados para la disciplina y el rendimiento real.
          </p>

          <nav aria-label="Canales oficiales de WeaVax" className="mt-9 w-full">
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/"
                  className={`group flex w-full rounded-2xl bg-[linear-gradient(90deg,#D900FF_0%,#1E1BFF_50%,#00E5FF_100%)] p-px shadow-[0_18px_50px_-30px_rgba(139,92,246,0.55)] transition-shadow duration-300 hover:shadow-[0_20px_60px_-22px_rgba(139,92,246,0.7)] ${focusRing}`}
                >
                  <span className="flex w-full items-center gap-4 rounded-[calc(1.8rem-1px)] bg-card p-4 sm:p-[18px]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background/60 text-foreground">
                      <Globe className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block text-[15px] font-semibold tracking-tight text-foreground">
                        Explorar WeaVax
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                        Sitio oficial · weavax.link
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>

              {socialLinks.map(({ name, handle, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:border-brand-purple/60 hover:shadow-[0_18px_50px_-24px_rgba(139,92,246,0.65)] sm:p-[18px] ${focusRing}`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-background/60 text-foreground/90 transition-colors duration-300 group-hover:border-brand-purple/50 group-hover:text-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block text-[15px] font-semibold tracking-tight text-foreground">
                        {name}
                      </span>
                      <span className="mt-0.5 block truncate text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                        {handle}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>

      <footer className="border-t border-border/80">
        <div className="mx-auto flex w-full max-w-md flex-col items-center gap-4 px-5 pb-24 pt-7 text-center sm:px-8">
          <a
            href={`mailto:${siteConfig.email}`}
            className={`inline-flex items-center gap-2 rounded-full text-sm font-medium text-foreground transition-colors hover:text-brand-cyan ${focusRing}`}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {siteConfig.email}
          </a>

          <nav aria-label="Enlaces legales">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs leading-relaxed text-muted-foreground">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`rounded-sm transition-colors hover:text-foreground ${focusRing}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="text-xs leading-relaxed text-muted-foreground/70">
            © 2026 WeaVax. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
