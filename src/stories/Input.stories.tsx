import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconSearch } from '@tabler/icons-react'
import { Input } from '../components/index.ts'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  args: { label: 'Medicamento' },
} satisfies Meta<typeof Input>

export default meta

export const VariantesYEstados: StoryObj<typeof meta> = {
  name: 'Input',
  render: () => (
    <div className="max-w-sm space-y-8">
      <section>
        <h2 className="mb-3 font-semibold">Tamaños</h2>
        <div className="space-y-4">
          <Input size="sm" label="sm" placeholder="Medicamento" />
          <Input size="md" label="md" placeholder="Medicamento" />
          <Input size="lg" label="lg" placeholder="Medicamento" />
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Con icono</h2>
        <Input label="Buscar" icon={IconSearch} placeholder="Medicamento" />
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Con ayuda</h2>
        <Input label="Medicamento" hint="Como aparece en la receta" />
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Con error</h2>
        <Input
          label="Correo"
          defaultValue="ana@"
          error="Escribe un correo completo"
        />
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Desactivado</h2>
        <Input label="Medicamento" defaultValue="Ibuprofeno" disabled />
      </section>
    </div>
  ),
}
