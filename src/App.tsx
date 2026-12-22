import { useEffect, useSyncExternalStore, type ComponentType } from 'react'
import { Tailwind } from './Tailwind'

// Cada archivo de src/screens/ se añade solo al menú: `antes.tsx` se abre en `#/antes`.
const screens = import.meta.glob<ComponentType>('./screens/*.tsx', { eager: true, import: 'default' })

const pages = [
  { path: '#/tailwind', name: 'Tailwind', Page: Tailwind },
  ...Object.entries(screens).map(([file, Page]) => {
    const slug = file.replace('./screens/', '').replace('.tsx', '')
    return { path: `#/${slug}`, name: slug.charAt(0).toUpperCase() + slug.slice(1).replaceAll('-', ' '), Page }
  }),
]

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function App() {
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash)
  // Sin dirección, se abre la primera página
  const current = hash === '' || hash === '#/' ? pages[0] : pages.find((page) => page.path === hash)

  useEffect(() => {
    document.title = `${current?.name ?? 'Página no encontrada'} · aitz-ds`
  }, [current])

  return (
    <div className="flex h-dvh flex-col bg-snow text-granite-900">
      <header className="shrink-0 border-b border-granite-200">
        <nav aria-label="Páginas" className="flex gap-1 overflow-x-auto px-4 py-2">
          {pages.map(({ path, name }) => (
            <a
              key={path}
              href={path}
              aria-current={path === current?.path ? 'page' : undefined}
              className="flex h-10 items-center rounded-lg px-4 text-sm font-medium whitespace-nowrap text-granite-700 transition-colors hover:bg-granite-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest-600 aria-[current=page]:bg-forest-100 aria-[current=page]:text-forest-800"
            >
              {name}
            </a>
          ))}
        </nav>
      </header>

      {/* La key hace que cada página se abra desde arriba, sin heredar el scroll de la anterior */}
      <main key={current?.path} className="min-h-0 flex-1 overflow-y-auto">
        {current ? (
          <current.Page />
        ) : (
          <div className="mx-auto max-w-2xl px-6 py-10">
            <h1 className="text-2xl font-semibold">Aquí no hay nada</h1>
            <p className="mt-2 text-granite-600">
              Esta dirección no lleva a ninguna página. Elige una en el menú de arriba.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
