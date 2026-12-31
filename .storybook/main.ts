import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/stories/**/*.mdx', '../src/stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  // Orden del menú.
  storySorts: [
    {
      order: [
        'Status',
        'Fundamentos',
        ['Primitivos', ['Colores', 'Tipografía', 'Espaciado y forma', 'Breakpoints'], 'Semánticos'],
        'Componentes',
      ],
    },
  ],
  // No envía datos de uso a Storybook.
  core: { disableTelemetry: true },
}

export default config
