import {
  IconBackpack,
  IconCompass,
  IconMap,
  IconMountain,
  IconRoute,
  IconSnowflake,
  IconTent,
  IconTrekking,
} from '@tabler/icons-react'
import type { ReactNode } from 'react'

// Todo lo que se ve en esta página son los valores que Tailwind trae de serie.
// Todavía no son los tokens de aitz-ds: sirven de referencia para decidir los nuestros.

const colors = [
  'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal',
  'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink',
  'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'mauve', 'olive',
  'mist', 'taupe',
]

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

// Las clases van escritas enteras para que Tailwind las encuentre al leer el código.
const spacing = [
  { name: '0.5', rem: '0.125rem', className: 'w-0.5' },
  { name: '1', rem: '0.25rem', className: 'w-1' },
  { name: '2', rem: '0.5rem', className: 'w-2' },
  { name: '3', rem: '0.75rem', className: 'w-3' },
  { name: '4', rem: '1rem', className: 'w-4' },
  { name: '5', rem: '1.25rem', className: 'w-5' },
  { name: '6', rem: '1.5rem', className: 'w-6' },
  { name: '8', rem: '2rem', className: 'w-8' },
  { name: '10', rem: '2.5rem', className: 'w-10' },
  { name: '12', rem: '3rem', className: 'w-12' },
  { name: '16', rem: '4rem', className: 'w-16' },
  { name: '20', rem: '5rem', className: 'w-20' },
  { name: '24', rem: '6rem', className: 'w-24' },
  { name: '32', rem: '8rem', className: 'w-32' },
  { name: '40', rem: '10rem', className: 'w-40' },
  { name: '48', rem: '12rem', className: 'w-48' },
  { name: '64', rem: '16rem', className: 'w-64' },
  { name: '96', rem: '24rem', className: 'w-96' },
]

const radii = [
  { name: 'rounded-none', value: '0', className: 'rounded-none' },
  { name: 'rounded-xs', value: '0.125rem', className: 'rounded-xs' },
  { name: 'rounded-sm', value: '0.25rem', className: 'rounded-sm' },
  { name: 'rounded-md', value: '0.375rem', className: 'rounded-md' },
  { name: 'rounded-lg', value: '0.5rem', className: 'rounded-lg' },
  { name: 'rounded-xl', value: '0.75rem', className: 'rounded-xl' },
  { name: 'rounded-2xl', value: '1rem', className: 'rounded-2xl' },
  { name: 'rounded-3xl', value: '1.5rem', className: 'rounded-3xl' },
  { name: 'rounded-4xl', value: '2rem', className: 'rounded-4xl' },
  { name: 'rounded-full', value: '9999px', className: 'rounded-full' },
]

const textSizes = [
  { name: 'text-xs', value: '0.75rem', className: 'text-xs' },
  { name: 'text-sm', value: '0.875rem', className: 'text-sm' },
  { name: 'text-base', value: '1rem', className: 'text-base' },
  { name: 'text-lg', value: '1.125rem', className: 'text-lg' },
  { name: 'text-xl', value: '1.25rem', className: 'text-xl' },
  { name: 'text-2xl', value: '1.5rem', className: 'text-2xl' },
  { name: 'text-3xl', value: '1.875rem', className: 'text-3xl' },
  { name: 'text-4xl', value: '2.25rem', className: 'text-4xl' },
  { name: 'text-5xl', value: '3rem', className: 'text-5xl' },
  { name: 'text-6xl', value: '3.75rem', className: 'text-6xl' },
  { name: 'text-7xl', value: '4.5rem', className: 'text-7xl' },
  { name: 'text-8xl', value: '6rem', className: 'text-8xl' },
  { name: 'text-9xl', value: '8rem', className: 'text-9xl' },
]

const icons = [
  { name: 'IconMountain', Icon: IconMountain },
  { name: 'IconBackpack', Icon: IconBackpack },
  { name: 'IconTent', Icon: IconTent },
  { name: 'IconCompass', Icon: IconCompass },
  { name: 'IconMap', Icon: IconMap },
  { name: 'IconRoute', Icon: IconRoute },
  { name: 'IconTrekking', Icon: IconTrekking },
  { name: 'IconSnowflake', Icon: IconSnowflake },
]

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-gray-600">{description}</p>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function App() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 text-gray-900">
      <h1 className="text-4xl font-bold">Tailwind</h1>
      <p className="mt-2 max-w-2xl text-gray-600">
        Estos son los valores que Tailwind CSS trae por defecto. No son todavía los de aitz-ds:
        los tenemos aquí como punto de partida para elegir los nuestros.
      </p>

      <Section title="Paleta de color" description="Cada color de Tailwind en sus tonos del 50 (más claro) al 950 (más oscuro).">
        <div className="overflow-x-auto">
          <div className="grid min-w-3xl grid-cols-[6rem_repeat(11,minmax(0,1fr))] gap-x-2 gap-y-3">
            <div />
            {shades.map((shade) => (
              <div key={shade} className="text-center text-xs text-gray-500">
                {shade}
              </div>
            ))}
            {colors.map((color) => (
              <div key={color} className="contents">
                <div className="self-center text-sm font-medium">{color}</div>
                {shades.map((shade) => (
                  <div
                    key={shade}
                    title={`${color}-${shade}`}
                    className={`h-10 rounded-md ring-1 ring-black/5 ring-inset bg-${color}-${shade}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Espaciado" description="La escala de espaciado: cada paso vale 0.25rem (4 px). Se usa para márgenes, rellenos, anchos y huecos.">
        <div className="space-y-2">
          {spacing.map((step) => (
            <div key={step.name} className="flex items-center gap-4">
              <div className="w-12 text-right font-mono text-sm">{step.name}</div>
              <div className="w-20 font-mono text-xs text-gray-500">{step.rem}</div>
              <div className={`h-4 rounded-sm bg-sky-500 ${step.className}`} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Radios" description="Lo redondeadas que quedan las esquinas.">
        <div className="flex flex-wrap gap-6">
          {radii.map((radius) => (
            <div key={radius.name} className="flex flex-col items-center gap-2">
              <div className={`size-20 border-2 border-gray-400 bg-gray-100 ${radius.className}`} />
              <div className="font-mono text-xs">{radius.name}</div>
              <div className="font-mono text-xs text-gray-500">{radius.value}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tamaños de texto" description="Los tamaños de letra de Tailwind, del más pequeño al más grande.">
        <div className="space-y-3">
          {textSizes.map((size) => (
            <div key={size.name} className="flex items-baseline gap-4 overflow-hidden">
              <div className="w-40 shrink-0 font-mono text-xs text-gray-500">
                {size.name} · {size.value}
              </div>
              <div className={`whitespace-nowrap ${size.className}`}>Gailur</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Iconos" description="Algunos iconos de Tabler Icons, la librería de iconos que usaremos.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {icons.map(({ name, Icon }) => (
            <div key={name} className="flex flex-col items-center gap-2 rounded-lg border border-gray-200 p-4">
              <Icon size={32} stroke={1.5} />
              <div className="font-mono text-xs">{name}</div>
            </div>
          ))}
        </div>
      </Section>
    </main>
  )
}

export default App
