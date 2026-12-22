import type { Metadata } from 'next'
import { ContentShell } from '@/components/content-shell'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Condiciones',
  description: 'Condiciones generales de uso de los productos y servicios del ecosistema WeaVax.',
  alternates: {
    canonical: '/condiciones',
  },
}

export default function TermsPage() {
  return (
    <ContentShell>
      <LegalPage
        title="Términos y Condiciones"
        intro="Estas condiciones generales regulan el uso de los productos y servicios del ecosistema WeaVax."
      >
        <section>
          <h2>Uso del servicio</h2>
          <p>
            Al crear una cuenta o utilizar cualquiera de nuestros productos aceptas estas condiciones y te
            comprometes a usar el servicio de forma lícita y conforme a su finalidad.
          </p>
        </section>

        <section>
          <h2>Cuentas y acceso</h2>
          <p>
            Eres responsable de mantener la confidencialidad de tus credenciales y de la actividad realizada desde
            tu cuenta. Notifícanos de inmediato cualquier uso no autorizado.
          </p>
        </section>

        <section>
          <h2>Disponibilidad y cambios</h2>
          <p>
            Trabajamos para mantener la disponibilidad del servicio, pero podemos realizar mantenimientos,
            actualizaciones o ajustes funcionales sin previo aviso.
          </p>
        </section>

        <section>
          <h2>Propiedad intelectual</h2>
          <p>
            La marca, el diseño, el código y la identidad visual de WeaVax pertenecen a sus titulares. No se
            permite su reproducción sin autorización.
          </p>
        </section>

        <section>
          <h2>Contacto</h2>
          <p>Para consultas sobre estas condiciones, escríbenos a soporte@weavax.link.</p>
        </section>
      </LegalPage>
    </ContentShell>
  )
}
