import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  parameters: {
    // Cada historia enseña todas las variantes a la vez, así que no hay opciones que cambiar.
    controls: { disable: true },
    options: { storySort: { order: ['Status', 'Componentes'] } },
  },
}

export default preview
