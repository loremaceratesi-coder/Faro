import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  IconAlertTriangle,
  IconCalendar,
  IconCheck,
} from '@tabler/icons-react'
import { Badge } from '../components/index.ts'

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Pendiente', variant: 'neutral', size: 'md' },
  argTypes: {
    children: { control: 'text', description: 'Texto de la etiqueta.' },
    variant: {
      control: 'select',
      options: ['neutral', 'info', 'success', 'warning', 'danger'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variantes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="neutral">neutral</Badge>
      <Badge variant="info">info</Badge>
      <Badge variant="success">success</Badge>
      <Badge variant="warning">warning</Badge>
      <Badge variant="danger">danger</Badge>
    </div>
  ),
}

export const Tamaños: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge size="sm">sm</Badge>
      <Badge size="md">md</Badge>
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="info" icon={IconCalendar}>
        Programada
      </Badge>
      <Badge variant="success" icon={IconCheck}>
        Tomada
      </Badge>
      <Badge variant="warning" size="sm" icon={IconAlertTriangle}>
        Caduca pronto
      </Badge>
    </div>
  ),
}
