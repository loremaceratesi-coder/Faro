import type { ReactNode } from 'react'
import {
  IconCalendar,
  IconChartBar,
  IconDental,
  IconEye,
  IconMicrophone,
  IconPill,
  IconStethoscope,
  IconTarget,
} from '@tabler/icons-react'
import colors from 'tailwindcss/colors'

// Todo lo que enseña esta página son valores por defecto de Tailwind,
// no decisiones de nuestro design system.

const colorNames = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'mauve',
  'olive',
  'mist',
  'taupe',
] as const

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

// Las clases se escriben enteras porque Tailwind las busca tal cual en el código.
const spacing = [
  { name: '0', className: 'w-0', value: '0 px' },
  { name: 'px', className: 'w-px', value: '1 px' },
  { name: '0.5', className: 'w-0.5', value: '2 px' },
  { name: '1', className: 'w-1', value: '4 px' },
  { name: '1.5', className: 'w-1.5', value: '6 px' },
  { name: '2', className: 'w-2', value: '8 px' },
  { name: '3', className: 'w-3', value: '12 px' },
  { name: '4', className: 'w-4', value: '16 px' },
  { name: '5', className: 'w-5', value: '20 px' },
  { name: '6', className: 'w-6', value: '24 px' },
  { name: '8', className: 'w-8', value: '32 px' },
  { name: '10', className: 'w-10', value: '40 px' },
  { name: '12', className: 'w-12', value: '48 px' },
  { name: '16', className: 'w-16', value: '64 px' },
  { name: '20', className: 'w-20', value: '80 px' },
  { name: '24', className: 'w-24', value: '96 px' },
  { name: '32', className: 'w-32', value: '128 px' },
  { name: '40', className: 'w-40', value: '160 px' },
  { name: '48', className: 'w-48', value: '192 px' },
]

const radii = [
  { className: 'rounded-none', value: '0 px' },
  { className: 'rounded-xs', value: '2 px' },
  { className: 'rounded-sm', value: '4 px' },
  { className: 'rounded-md', value: '6 px' },
  { className: 'rounded-lg', value: '8 px' },
  { className: 'rounded-xl', value: '12 px' },
  { className: 'rounded-2xl', value: '16 px' },
  { className: 'rounded-3xl', value: '24 px' },
  { className: 'rounded-4xl', value: '32 px' },
  { className: 'rounded-full', value: 'círculo' },
]

const textSizes = [
  { className: 'text-xs', value: '12 px' },
  { className: 'text-sm', value: '14 px' },
  { className: 'text-base', value: '16 px' },
  { className: 'text-lg', value: '18 px' },
  { className: 'text-xl', value: '20 px' },
  { className: 'text-2xl', value: '24 px' },
  { className: 'text-3xl', value: '30 px' },
  { className: 'text-4xl', value: '36 px' },
  { className: 'text-5xl', value: '48 px' },
  { className: 'text-6xl', value: '60 px' },
  { className: 'text-7xl', value: '72 px' },
  { className: 'text-8xl', value: '96 px' },
  { className: 'text-9xl', value: '128 px' },
]

const icons = [
  { name: 'IconPill', Icon: IconPill },
  { name: 'IconCalendar', Icon: IconCalendar },
  { name: 'IconStethoscope', Icon: IconStethoscope },
  { name: 'IconDental', Icon: IconDental },
  { name: 'IconEye', Icon: IconEye },
  { name: 'IconMicrophone', Icon: IconMicrophone },
  { name: 'IconTarget', Icon: IconTarget },
  { name: 'IconChartBar', Icon: IconChartBar },
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="mb-6 text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default function Tailwind() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 text-neutral-900 sm:px-6">
      <h1 className="text-4xl font-bold">Tailwind</h1>
      <p className="mt-3 max-w-2xl text-neutral-600">
        Estos son los valores que Tailwind trae por defecto. No son los de
        nuestro design system, que todavía está por definir.
      </p>

      <Section title="Colores">
        <div className="space-y-2">
          <div className="hidden grid-cols-[5rem_repeat(11,minmax(0,1fr))] gap-1 text-center text-xs text-neutral-600 sm:grid">
            <span />
            {shades.map((shade) => (
              <span key={shade}>{shade}</span>
            ))}
          </div>
          {colorNames.map((name) => (
            <div
              key={name}
              className="grid grid-cols-11 items-center gap-1 sm:grid-cols-[5rem_repeat(11,minmax(0,1fr))]"
            >
              <span className="col-span-11 text-sm sm:col-span-1">{name}</span>
              {shades.map((shade) => (
                <div
                  key={shade}
                  title={`${name}-${shade}`}
                  className="h-10 rounded-sm"
                  style={{ backgroundColor: colors[name][shade] }}
                />
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Espaciado">
        <ul className="space-y-2">
          {spacing.map(({ name, className, value }) => (
            <li key={name} className="flex items-center text-sm">
              <span className="w-12">{name}</span>
              <span className="w-16 text-neutral-600">{value}</span>
              <span className={`h-4 bg-neutral-800 ${className}`} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Radios">
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-5">
          {radii.map(({ className, value }) => (
            <li key={className} className="text-sm">
              <div
                className={`mb-2 size-24 border border-neutral-400 bg-neutral-200 ${className}`}
              />
              <div>{className}</div>
              <div className="text-neutral-600">{value}</div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Tamaños de texto">
        <ul className="space-y-4">
          {textSizes.map(({ className, value }) => (
            <li
              key={className}
              className="sm:flex sm:items-baseline"
            >
              <div className="w-40 shrink-0 text-sm">
                {className} <span className="text-neutral-600">{value}</span>
              </div>
              <div className={className}>Salud</div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Iconos de Tabler">
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
          {icons.map(({ name, Icon }) => (
            <li key={name} className="flex flex-col items-center gap-2 text-xs">
              <Icon size={32} aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </Section>
    </main>
  )
}
