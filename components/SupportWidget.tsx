'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Headset, Mail, MessageCircle, X } from 'lucide-react'
import { siteConfig, SUPPORT_WHATSAPP_URL } from '@/lib/site'

const supportOptions = [
  {
    id: 'whatsapp',
    label: 'Hablar por WhatsApp',
    href: SUPPORT_WHATSAPP_URL,
    external: true,
    Icon: MessageCircle,
  },
  {
    id: 'email',
    label: `Enviar correo (${siteConfig.email})`,
    href: `mailto:${siteConfig.email}?subject=${encodeURIComponent('Soporte WeaVax')}`,
    external: false,
    Icon: Mail,
  },
]

export function SupportWidget() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={rootRef} className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      {open && (
        <div
          id={menuId}
          className="absolute bottom-full right-0 mb-3 w-80 max-w-[calc(100vw-2.5rem)] origin-bottom-right animate-in rounded-2xl border border-border bg-card p-2 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9),0_0_45px_-16px_rgba(139,92,246,0.5)] duration-200 fade-in-0 zoom-in-95 motion-reduce:animate-none"
        >
          <div className="flex items-center gap-2.5 px-3 pb-3 pt-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-purple/30 bg-brand-purple/10 text-brand-purple">
              <Headset className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold tracking-tight text-foreground">Soporte WeaVax</p>
              <p className="text-xs leading-relaxed text-muted-foreground">¿En qué te ayudamos?</p>
            </div>
          </div>
          <div className="mx-1 border-t border-border/80" />
          <nav aria-label="Opciones de soporte" className="mt-1.5 flex flex-col">
            {supportOptions.map(({ id, label, href, external, Icon }) => (
              <a
                key={id}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-background/70 hover:text-brand-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                <Icon className="h-4 w-4 shrink-0 text-brand-purple" aria-hidden="true" />
                <span className="min-w-0 flex-1 leading-snug">
                  {label}
                  {external && <span className="sr-only"> (se abre en una pestaña nueva)</span>}
                </span>
              </a>
            ))}
          </nav>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? 'Cerrar soporte' : 'Abrir soporte'}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-[0_14px_40px_-14px_rgba(0,0,0,0.9)] transition-all duration-200 hover:border-brand-purple/60 hover:text-brand-purple hover:shadow-[0_16px_45px_-14px_rgba(139,92,246,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-expanded:border-brand-purple/70 aria-expanded:text-brand-purple"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
