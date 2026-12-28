import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconCalendar, IconPlus, IconTrash } from '@tabler/icons-react'
import { Button } from '../components/index.ts'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: {
    children: 'Pedir cita',
    variant: 'primary',
    size: 'md',
    disabled: false,
  },
  argTypes: {
    children: { control: 'text', description: 'Texto del botón.' },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'danger'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean', description: 'Desactiva el botón.' },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variantes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">primary</Button>
      <Button variant="secondary">secondary</Button>
      <Button variant="ghost">ghost</Button>
      <Button variant="danger">danger</Button>
    </div>
  ),
}

export const Tamaños: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">sm</Button>
      <Button size="md">md</Button>
      <Button size="lg">lg</Button>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  parameters: { controls: { disable: true } },
  render: () => (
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
  ),
}

export const Estados: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-sm">Activado</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">primary</Button>
          <Button variant="secondary">secondary</Button>
          <Button variant="ghost">ghost</Button>
          <Button variant="danger">danger</Button>
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm">Desactivado</p>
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
      </div>
    </div>
  ),
}

export const AnchoCompleto: Story = {
  name: 'Ancho completo',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="max-w-sm">
      <Button className="w-full" icon={IconPlus}>
        Pedir cita
      </Button>
    </div>
  ),
}
