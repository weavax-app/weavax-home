import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { SupportWidget } from '@/components/SupportWidget'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const siteDescription =
  'WeaVax construye la infraestructura operativa y personal que conecta atletas, gimnasios y hábitos de alto nivel.'

export const metadata: Metadata = {
  metadataBase: new URL('https://weavax.link'),
  title: {
    default: 'WeaVax — Ecosistema de software de alto rendimiento',
    template: '%s · WeaVax',
  },
  description: siteDescription,
  applicationName: 'WeaVax',
  keywords: ['WeaVax', 'software', 'gimnasios', 'rendimiento', 'Cochabamba', 'Bolivia', 'Core', 'Manager', 'Club'],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/brand/weavax.png', type: 'image/png' }],
    apple: '/brand/weavax.png',
  },
  openGraph: {
    type: 'website',
    locale: 'es_BO',
    url: '/',
    siteName: 'WeaVax',
    title: 'WeaVax — Ecosistema de software de alto rendimiento',
    description: siteDescription,
    images: [
      {
        url: '/brand/weavax.png',
        width: 512,
        height: 512,
        alt: 'WeaVax',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'WeaVax — Ecosistema de software de alto rendimiento',
    description: siteDescription,
    images: ['/brand/weavax.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0A0A0C',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} dark bg-background`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
        <SupportWidget />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
