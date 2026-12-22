import type { Metadata } from 'next'
import { Mail } from 'lucide-react'
import { ContentShell } from '@/components/content-shell'
import { LegalPage } from '@/components/legal-page'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Eliminar cuenta',
  description: 'Solicita la eliminación de tu cuenta y de los datos asociados en los productos WeaVax.',
  alternates: {
    canonical: '/eliminar-cuenta',
  },
}

export default function DeleteAccountPage() {
  return (
    <ContentShell>
      <LegalPage
        title="Eliminar cuenta"
        intro="Puedes solicitar la eliminación de tu cuenta y de los datos asociados en cualquier momento. El proceso es manual y se gestiona por correo."
        action={
          <a
            href={`mailto:${siteConfig.email}?subject=Eliminar%20cuenta`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Solicitar eliminación
          </a>
        }
      >
        <section>
          <h2>Cómo solicitarlo</h2>
          <ol>
            <li>
              Escríbenos a soporte@weavax.link desde el correo vinculado a tu cuenta, con el asunto «Eliminar
              cuenta».
            </li>
            <li>Indica el producto (Core, Manager o Club) y el correo o identificador de tu cuenta.</li>
            <li>Verifica la solicitud respondiendo al correo de confirmación que te enviaremos.</li>
          </ol>
        </section>

        <section>
          <h2>Qué eliminamos</h2>
          <p>
            Al completar el proceso eliminamos tu cuenta y los datos personales asociados. Algunos registros
            operativos podrán conservarse únicamente cuando exista una obligación legal aplicable.
          </p>
        </section>

        <section>
          <h2>Confirmación</h2>
          <p>Te confirmaremos por correo cuando la eliminación se haya completado.</p>
        </section>
      </LegalPage>
    </ContentShell>
  )
}
