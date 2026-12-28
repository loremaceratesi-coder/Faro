import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconAlertTriangle, IconCheck } from '@tabler/icons-react'
import { Badge } from '../components/index.ts'

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
} satisfies Meta<typeof Badge>

export default meta

export const VariantesYEstados: StoryObj<typeof meta> = {
  name: 'Badge',
  render: () => (
    <div className="space-y-8">
      <section>
        <h2 className="mb-3 font-semibold">Variantes</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="neutral">neutral</Badge>
          <Badge variant="info">info</Badge>
          <Badge variant="success">success</Badge>
          <Badge variant="warning">warning</Badge>
          <Badge variant="danger">danger</Badge>
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Tamaños</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Badge size="sm">sm</Badge>
          <Badge size="md">md</Badge>
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Con icono</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="success" icon={IconCheck}>
            Tomada
          </Badge>
          <Badge variant="warning" size="sm" icon={IconAlertTriangle}>
            Caduca pronto
          </Badge>
        </div>
      </section>
    </div>
  ),
}
