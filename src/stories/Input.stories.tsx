import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconSearch } from '@tabler/icons-react'
import { Input } from '../components/index.ts'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  args: {
    label: 'Medicamento',
    placeholder: 'Ibuprofeno',
    size: 'md',
    disabled: false,
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    hint: { control: 'text' },
    error: { control: 'text' },
    placeholder: {
      control: 'text',
      description: 'Ejemplo que se ve mientras el campo está vacío.',
    },
    disabled: { control: 'boolean', description: 'Desactiva el campo.' },
    icon: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Tamaños: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="space-y-4">
      <Input size="sm" label="sm" placeholder="Ibuprofeno" />
      <Input size="md" label="md" placeholder="Ibuprofeno" />
      <Input size="lg" label="lg" placeholder="Ibuprofeno" />
    </div>
  ),
}

export const ConIcono: Story = {
  name: 'Con icono',
  args: { label: 'Buscar', icon: IconSearch },
}

export const ConAyuda: Story = {
  name: 'Con ayuda',
  args: { hint: 'Como aparece en la receta' },
}

export const Estados: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="space-y-6">
      <Input label="Activado" defaultValue="Ibuprofeno" />
      <Input
        label="Con error"
        defaultValue="ana@"
        error="Escribe un correo completo"
      />
      <Input label="Desactivado" defaultValue="Ibuprofeno" disabled />
    </div>
  ),
}
