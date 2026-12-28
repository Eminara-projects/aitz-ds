import type { CSSProperties, ReactNode } from 'react'
import tokens from '../../tokens/tokens.json'

// Las muestras de la página Fundamentos/Primitivos. Los nombres y los valores salen
// de tokens/tokens.json: si allí se añade o se cambia uno, aquí se ve solo.

type Dimension = { value: number; unit: string }
type Color = { colorSpace: string; components: number[]; alpha?: number; hex?: string }
type Token<Value> = { name: string; value: Value }

const { primitive } = tokens

/**
 * Los tokens de un grupo, sin sus datos (`$type`, `$description`).
 * JavaScript adelanta las claves como «100» a las que son como «050»,
 * así que los nombres numéricos se vuelven a ordenar.
 */
function tokensOf<Value>(group: object): Token<Value>[] {
  return Object.entries(group)
    .filter(([name]) => !name.startsWith('$'))
    .map(([name, token]) => ({ name, value: (token as { $value: Value }).$value }))
    .sort((a, b) => Number(a.name) - Number(b.name) || 0)
}

const toCss = ({ value, unit }: Dimension) => `${value}${unit}`

/** El valor tal como está en el archivo y, si va en rem, también en píxeles. */
const label = (dimension: Dimension) =>
  dimension.unit === 'rem' ? `${toCss(dimension)} · ${dimension.value * 16}px` : toCss(dimension)

function colorToCss({ colorSpace, components, alpha = 1, hex }: Color) {
  if (hex) return hex
  const values = components.join(' ')
  const opacity = alpha < 1 ? ` / ${alpha}` : ''
  return colorSpace === 'oklch' ? `oklch(${values}${opacity})` : `color(${colorSpace} ${values}${opacity})`
}

const familyToCss = (family: string[]) =>
  family.map((name) => (name.includes(' ') ? `"${name}"` : name)).join(', ')

const spacing = tokensOf<Dimension>(primitive.spacing)
const radii = tokensOf<Dimension>(primitive.radius)
const borderWidths = tokensOf<Dimension>(primitive['border-width'])
const families = tokensOf<string[]>(primitive['font-family'])
const fontSizes = tokensOf<Dimension>(primitive['font-size'])
const fontWeights = tokensOf<number>(primitive['font-weight'])
const lineHeights = tokensOf<Dimension>(primitive['line-height'])
const offsets = tokensOf<Dimension>(primitive.shadow.offset)
const blurs = tokensOf<Dimension>(primitive.shadow.blur)
const shadowColors = tokensOf<Color>(primitive.shadow.color)
const breakpoints = tokensOf<Dimension>(primitive.breakpoint)

// `sb-unstyled` evita que Storybook aplique sus propios estilos a las muestras
function Samples({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`sb-unstyled my-6 font-sans text-granite-900 ${className}`}>{children}</div>
}

function Caption({ name, value }: { name: string; value: string }) {
  return (
    <div className="font-mono text-xs">
      <div className="font-medium">{name}</div>
      <div className="text-granite-600">{value}</div>
    </div>
  )
}

/** Una fila con el nombre y el valor a la izquierda y la muestra a la derecha. */
function Row({ name, value, children }: { name: string; value: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-36 shrink-0">
        <Caption name={name} value={value} />
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

export function Colors() {
  const palettes = Object.entries(primitive.color).filter(([name]) => !name.startsWith('$'))
  return (
    <Samples className="space-y-8">
      {palettes.map(([palette, group]) => (
        <div key={palette}>
          <div className="mb-3 text-sm font-semibold">{palette}</div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {tokensOf<Color>(group as object).map(({ name, value }) => (
              <div key={name} className="space-y-2">
                <div
                  className="h-14 rounded-md border border-granite-200"
                  style={{ background: colorToCss(value) }}
                />
                <Caption name={`${palette}.${name}`} value={colorToCss(value)} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </Samples>
  )
}

export function Spacing() {
  return (
    <Samples className="space-y-3">
      {spacing.map(({ name, value }) => (
        <Row key={name} name={name} value={label(value)}>
          <div className="h-4 bg-forest-700" style={{ width: toCss(value) }} />
        </Row>
      ))}
    </Samples>
  )
}

export function Radii() {
  return (
    <Samples className="flex flex-wrap gap-6">
      {radii.map(({ name, value }) => (
        <div key={name} className="space-y-2">
          <div
            className="size-20 border-2 border-forest-700 bg-forest-50"
            style={{ borderRadius: toCss(value) }}
          />
          <Caption name={name} value={label(value)} />
        </div>
      ))}
    </Samples>
  )
}

export function BorderWidths() {
  return (
    <Samples className="flex flex-wrap gap-6">
      {borderWidths.map(({ name, value }) => (
        <div key={name} className="space-y-2">
          <div
            className="size-20 border-solid border-forest-700 bg-granite-50"
            style={{ borderWidth: toCss(value) }}
          />
          <Caption name={name} value={label(value)} />
        </div>
      ))}
    </Samples>
  )
}

export function FontFamilies() {
  return (
    <Samples className="space-y-6">
      {families.map(({ name, value }) => (
        <div key={name} className="space-y-2">
          <div className="text-2xl" style={{ fontFamily: familyToCss(value) }}>
            Monte Perdido, 3.355 m
          </div>
          <Caption name={name} value={familyToCss(value)} />
        </div>
      ))}
    </Samples>
  )
}

export function FontSizes() {
  return (
    <Samples className="space-y-4">
      {fontSizes.map(({ name, value }) => (
        <Row key={name} name={name} value={label(value)}>
          <div className="leading-tight" style={{ fontSize: toCss(value) }}>
            Una salida al monte
          </div>
        </Row>
      ))}
    </Samples>
  )
}

export function FontWeights() {
  return (
    <Samples className="space-y-4">
      {fontWeights.map(({ name, value }) => (
        <Row key={name} name={name} value={String(value)}>
          <div className="text-xl" style={{ fontWeight: value }}>
            Una salida al monte
          </div>
        </Row>
      ))}
    </Samples>
  )
}

export function LineHeights() {
  return (
    <Samples className="space-y-6">
      {lineHeights.map(({ name, value }) => (
        <Row key={name} name={name} value={label(value)}>
          <div className="max-w-md bg-forest-50 text-sm" style={{ lineHeight: toCss(value) }}>
            Salimos temprano del aparcamiento, cruzamos el bosque y llegamos al collado con el sol de cara.
          </div>
        </Row>
      ))}
    </Samples>
  )
}

function ShadowSample({ name, value, shadow }: { name: string; value: string; shadow: CSSProperties['boxShadow'] }) {
  return (
    <div className="space-y-5">
      <div className="size-20 rounded-md bg-white" style={{ boxShadow: shadow }} />
      <Caption name={name} value={value} />
    </div>
  )
}

export function Shadows() {
  // Una pieza sola no se ve, así que cada muestra toma prestadas las demás del propio archivo
  const color = colorToCss(shadowColors[shadowColors.length - 1].value)
  const offset = toCss(offsets[offsets.length - 2].value)
  const blur = toCss(blurs[blurs.length - 2].value)
  const pieces = [
    {
      title: 'offset',
      note: 'Cuánto baja la sombra. Aquí, sin difuminar.',
      samples: offsets.map(({ name, value }) => ({ name, value: label(value), shadow: `0 ${toCss(value)} 0 ${color}` })),
    },
    {
      title: 'blur',
      note: 'Cuánto se difumina. Aquí, sin desplazar.',
      samples: blurs.map(({ name, value }) => ({ name, value: label(value), shadow: `0 0 ${toCss(value)} ${color}` })),
    },
    {
      title: 'color',
      note: `Lo oscura que es. Aquí, con ${offset} de desplazamiento y ${blur} de difuminado.`,
      samples: shadowColors.map(({ name, value }) => ({
        name,
        value: `negro al ${(value.alpha ?? 1) * 100} %`,
        shadow: `0 ${offset} ${blur} ${colorToCss(value)}`,
      })),
    },
  ]
  return (
    <Samples className="space-y-10">
      {pieces.map(({ title, note, samples }) => (
        <div key={title}>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 mb-5 text-sm text-granite-600">{note}</div>
          <div className="flex flex-wrap gap-8 rounded-md bg-granite-100 p-6">
            {samples.map((sample) => (
              <ShadowSample key={sample.name} {...sample} />
            ))}
          </div>
        </div>
      ))}
    </Samples>
  )
}

export function Breakpoints() {
  const widest = Math.max(...breakpoints.map(({ value }) => value.value))
  return (
    <Samples className="space-y-3">
      {breakpoints.map(({ name, value }) => (
        <Row key={name} name={name} value={label(value)}>
          <div
            className="h-8 rounded-md border border-forest-700 bg-forest-50"
            style={{ width: `${(value.value / widest) * 100}%` }}
          />
        </Row>
      ))}
    </Samples>
  )
}
