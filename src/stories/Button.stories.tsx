import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendar, IconPlus, IconTrash } from '@tabler/icons-react'
import { Button } from '../components/index.ts'

const meta = {
  title: 'Componentes/Button',
  component: Button,
} satisfies Meta<typeof Button>

export default meta

export const VariantesYEstados: StoryObj<typeof meta> = {
  name: 'Button',
  render: () => (
    <div className="space-y-8">
      <section>
        <h2 className="mb-3 font-semibold">Variantes</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">primary</Button>
          <Button variant="secondary">secondary</Button>
          <Button variant="ghost">ghost</Button>
          <Button variant="danger">danger</Button>
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Tamaños</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">sm</Button>
          <Button size="md">md</Button>
          <Button size="lg">lg</Button>
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Con icono</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" icon={IconPlus}>
            Pedir cita
          </Button>
          <Button variant="secondary" icon={IconCalendar}>
            Ver citas
          </Button>
          <Button variant="danger" size="lg" icon={IconTrash}>
            Borrar nota
          </Button>
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Desactivado</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" disabled>
            primary
          </Button>
          <Button variant="secondary" disabled>
            secondary
          </Button>
          <Button variant="ghost" disabled>
            ghost
          </Button>
          <Button variant="danger" disabled>
            danger
          </Button>
        </div>
      </section>
    </div>
  ),
}
