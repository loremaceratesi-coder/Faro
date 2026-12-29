import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  // Crea la página Docs de cada componente.
  tags: ['autodocs'],
  parameters: {
    options: { storySort: { order: ['Status', 'Fundamentos', 'Componentes'] } },
  },
}

export default preview
