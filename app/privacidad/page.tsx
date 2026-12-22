import type { Metadata } from 'next'
import Link from 'next/link'
import { ContentShell } from '@/components/content-shell'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Privacidad',
  description: 'Cómo WeaVax protege y aísla la información dentro de su ecosistema de software.',
  alternates: {
    canonical: '/privacidad',
  },
}

export default function PrivacyPage() {
  return (
    <ContentShell>
      <LegalPage
        title="Política de Privacidad"
        intro="En WeaVax la privacidad forma parte de la arquitectura. Este resumen explica cómo tratamos la información dentro de nuestro ecosistema."
      >
        <section>
          <h2>Información que tratamos</h2>
          <p>
            Cada producto trata únicamente la información necesaria para funcionar: datos de cuenta, hábitos,
            rutinas y registros de entrenamiento en Core; información operativa de recepción, accesos y caja en
            Manager; y actividad deportiva, pases digitales y rankings en Club.
          </p>
        </section>

        <section>
          <h2>Aislamiento y seguridad</h2>
          <p>
            Los datos se mantienen aislados por cuenta y operan bajo estándares de seguridad de Google Cloud y
            Firebase, con control estricto de acceso.
          </p>
        </section>

        <section>
          <h2>Sin publicidad invasiva</h2>
          <p>No mostramos anuncios invasivos ni comercializamos datos personales con terceros.</p>
        </section>

        <section>
          <h2>Tus derechos</h2>
          <p>
            Puedes solicitar acceso, corrección o eliminación de tu cuenta y de los datos asociados en cualquier
            momento desde la página <Link href="/eliminar-cuenta">Eliminar cuenta</Link>.
          </p>
        </section>

        <section>
          <h2>Contacto</h2>
          <p>Para cualquier consulta sobre privacidad, escríbenos a soporte@weavax.link.</p>
        </section>
      </LegalPage>
    </ContentShell>
  )
}
