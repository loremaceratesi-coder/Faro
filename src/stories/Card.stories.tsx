import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconPill } from '@tabler/icons-react'
import { Button, Card } from '../components/index.ts'

const meta = {
  title: 'Componentes/Card',
  component: Card,
  args: {
    title: 'Medicación de hoy',
    children: 'Ibuprofeno 400 mg, después de comer.',
    variant: 'outline',
    size: 'md',
  },
  argTypes: {
    title: { control: 'text' },
    children: { control: 'text', description: 'Contenido de la tarjeta.' },
    variant: { control: 'inline-radio', options: ['outline', 'filled'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    titleAs: { control: 'inline-radio', options: ['h2', 'h3', 'h4'] },
    icon: { control: false },
    footer: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variantes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="space-y-4">
      <Card variant="outline" title="outline">
        Ibuprofeno 400 mg, después de comer.
      </Card>
      <Card variant="filled" title="filled">
        Ibuprofeno 400 mg, después de comer.
      </Card>
    </div>
  ),
}

export const Padding: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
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
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  args: { icon: IconPill },
}

export const ConPie: Story = {
  name: 'Con pie',
  args: {
    title: 'Próxima cita',
    children: 'Dentista, martes a las 10:00.',
    footer: (
      <Button variant="secondary" size="sm">
        Cambiar cita
      </Button>
    ),
  },
}

export const SinCabecera: Story = {
  name: 'Sin cabecera',
  args: { title: undefined },
}
