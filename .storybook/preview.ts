// Lato, la fuente de la marca, en los pesos de tokens/tokens.json.
import '@fontsource/lato/400.css'
import '@fontsource/lato/500.css'
import '@fontsource/lato/600.css'
import '@fontsource/lato/700.css'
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
