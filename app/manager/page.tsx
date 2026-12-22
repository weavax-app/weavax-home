import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { ManagerCta } from '@/components/manager/manager-cta'
import { ManagerFeatures } from '@/components/manager/manager-features'
import { ManagerHero } from '@/components/manager/manager-hero'

const managerDescription =
  'WeaVax Manager es la PWA para la recepción de tu gimnasio: alta rápida sin correo, check-in híbrido, caja diaria desglosada y alertas por WhatsApp.'

export const metadata: Metadata = {
  title: 'Manager',
  description: managerDescription,
  alternates: {
    canonical: '/manager',
  },
  openGraph: {
    type: 'website',
    locale: 'es_BO',
    url: '/manager',
    siteName: 'WeaVax',
    title: 'WeaVax Manager — Control total de tu gimnasio, sin fricción.',
    description: managerDescription,
    images: [
      {
        url: '/brand/manager.png',
        width: 1024,
        height: 1024,
        alt: 'WeaVax Manager',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'WeaVax Manager — Control total de tu gimnasio, sin fricción.',
    description: managerDescription,
    images: ['/brand/manager.png'],
  },
}

export default function ManagerPage() {
  return (
    <ContentShell>
      <ManagerHero />
      <ManagerFeatures />
      <ManagerCta />
    </ContentShell>
  )
}
