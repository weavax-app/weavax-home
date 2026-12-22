import { Ecosystem } from '@/components/ecosystem'
import { Hero } from '@/components/hero'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Standards } from '@/components/standards'

export default function Page() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Ecosystem />
        <Standards />
      </main>
      <SiteFooter />
    </div>
  )
}
