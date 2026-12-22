export const siteConfig = {
  name: 'WeaVax',
  url: 'https://weavax.link',
  email: 'soporte@weavax.link',
  tagline: 'Ingeniería de alto rendimiento desde Cochabamba, Bolivia.',
}

export const MANAGER_APP_URL = 'https://manager.weavax.link'

export const SUPPORT_WHATSAPP_URL = 'https://wa.me/59175483849'

export const navLinks = [
  { label: 'Ecosistema', href: '/#ecosistema' },
  { label: 'Arquitectura', href: '/#arquitectura' },
  { label: 'Estándares', href: '/#estandares' },
]

export const footerLinks = [
  { label: 'Links', href: '/links' },
  { label: 'Privacidad', href: '/privacidad' },
  { label: 'Condiciones', href: '/condiciones' },
  { label: 'Eliminar cuenta', href: '/eliminar-cuenta' },
]

export type Product = {
  name: string
  shortName: string
  tag: string
  description: string
  href: string
  external: boolean
  ctaLabel: string
  logo: string
  dotClass: string
}

export const products: Product[] = [
  {
    name: 'WeaVax Core',
    shortName: 'Core',
    tag: 'Productividad & Rendimiento Personal',
    description:
      'Sistema operativo personal para seguimiento de hábitos, rutinas, fuerza (1RM), nutrición y agenda sincronizada.',
    href: 'https://core.weavax.link',
    external: true,
    ctaLabel: 'Abrir Core',
    logo: '/brand/core.png',
    dotClass: 'bg-brand-cyan',
  },
  {
    name: 'WeaVax Manager',
    shortName: 'Manager',
    tag: 'B2B • Operación de Gimnasios',
    description:
      'PWA de recepción y control administrativo sin fricción: altas rápidas, check-in instantáneo, caja diaria desglosada y alertas por WhatsApp.',
    href: '/manager',
    external: false,
    ctaLabel: 'Ver más sobre Manager',
    logo: '/brand/manager.png',
    dotClass: 'bg-brand-purple',
  },
  {
    name: 'WeaVax Club',
    shortName: 'Club',
    tag: 'Comunidad & Atletas',
    description:
      'Pase digital QR, rachas de disciplina, descubrimientos de gimnasios y rankings competitivos para atletas.',
    href: 'https://club.weavax.link',
    external: true,
    ctaLabel: 'Abrir Club',
    logo: '/brand/club.png',
    dotClass: 'bg-brand-magenta',
  },
]
