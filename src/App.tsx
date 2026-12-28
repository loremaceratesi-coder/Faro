import { useSyncExternalStore } from 'react'
import type { ComponentType } from 'react'
import Tailwind from './Tailwind.tsx'

type Page = { path: string; name: string; Component: ComponentType }

// Cada archivo de src/screens/ aparece solo en el menú.
// Su dirección es el nombre del archivo: antes.tsx se abre en #/antes.
const screenFiles = import.meta.glob<{ default: ComponentType }>(
  './screens/*.tsx',
  { eager: true },
)

const pages: Page[] = [
  { path: 'tailwind', name: 'Tailwind', Component: Tailwind },
  ...Object.entries(screenFiles).map(([file, module]) => {
    const path = file.replace('./screens/', '').replace('.tsx', '')
    return {
      path,
      name: path.charAt(0).toUpperCase() + path.slice(1),
      Component: module.default,
    }
  }),
]

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function getPath() {
  return window.location.hash.replace(/^#\/?/, '')
}

export default function App() {
  // Sin dirección, se abre la primera página.
  const path = useSyncExternalStore(subscribe, getPath) || pages[0].path
  const page = pages.find((item) => item.path === path)

  return (
    <div className="flex h-dvh flex-col">
      <nav
        aria-label="Pantallas"
        className="flex shrink-0 gap-1 overflow-x-auto border-b border-neutral-200 px-4 py-2"
      >
        {pages.map((item) => (
          <a
            key={item.path}
            href={`#/${item.path}`}
            aria-current={item === page ? 'page' : undefined}
            className="rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-teal-700 aria-[current=page]:bg-teal-50 aria-[current=page]:text-teal-800"
          >
            {item.name}
          </a>
        ))}
      </nav>
      <div key={path} className="min-h-0 flex-1 overflow-y-auto">
        {page ? (
          <page.Component />
        ) : (
          <main className="p-6">
            <h1 className="text-xl font-semibold">Esta pantalla no existe</h1>
            <p className="mt-2">Elige una en el menú de arriba.</p>
          </main>
        )}
      </div>
    </div>
  )
}
