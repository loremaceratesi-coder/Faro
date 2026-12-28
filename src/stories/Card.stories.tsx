import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconPill } from '@tabler/icons-react'
import { Card } from '../components/index.ts'

const meta = {
  title: 'Componentes/Card',
  component: Card,
} satisfies Meta<typeof Card>

export default meta

export const VariantesYEstados: StoryObj<typeof meta> = {
  name: 'Card',
  render: () => (
    <div className="max-w-md space-y-8">
      <section>
        <h2 className="mb-3 font-semibold">Variantes</h2>
        <div className="space-y-4">
          <Card variant="outline" title="outline">
            Ibuprofeno 400 mg, después de comer.
          </Card>
          <Card variant="filled" title="filled">
            Ibuprofeno 400 mg, después de comer.
          </Card>
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Tamaños</h2>
        <div className="space-y-4">
          <Card size="sm" title="sm">
            Dentista, martes a las 10:00.
          </Card>
          <Card size="md" title="md">
            Dentista, martes a las 10:00.
          </Card>
          <Card size="lg" title="lg">
            Dentista, martes a las 10:00.
          </Card>
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Con icono</h2>
        <Card title="Medicación de hoy" icon={IconPill}>
          Ibuprofeno 400 mg, después de comer.
        </Card>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Sin título</h2>
        <Card>Ibuprofeno 400 mg, después de comer.</Card>
      </section>
    </div>
  ),
}
