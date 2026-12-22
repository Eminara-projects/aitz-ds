import type { Icon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

type BadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
type BadgeAppearance = 'soft' | 'solid'
type BadgeSize = 'sm' | 'md'

type BadgeProps = ComponentProps<'span'> & {
  /** El texto de la etiqueta. */
  children: ReactNode
  /** Qué tipo de información da. El color acompaña al texto, no lo sustituye. */
  variant?: BadgeVariant
  /** Suave, con borde, o con color vivo y sin borde. */
  appearance?: BadgeAppearance
  size?: BadgeSize
  /** Icono de Tabler, sin crear: `icon={IconCheck}`. */
  icon?: Icon
}

const variants: Record<BadgeAppearance, Record<BadgeVariant, string>> = {
  soft: {
    neutral: 'bg-granite-100 text-granite-700 ring-1 ring-inset ring-granite-300',
    accent: 'bg-lichen-100 text-lichen-800 ring-1 ring-inset ring-lichen-300',
    success: 'bg-success-100 text-success-800 ring-1 ring-inset ring-success-300',
    warning: 'bg-warning-100 text-warning-800 ring-1 ring-inset ring-warning-300',
    danger: 'bg-danger-100 text-danger-800 ring-1 ring-inset ring-danger-300',
    info: 'bg-info-100 text-info-800 ring-1 ring-inset ring-info-300',
  },
  // El liquen y el ocre son claros: llevan el texto oscuro para que se lea bien
  solid: {
    neutral: 'bg-granite-600 text-snow',
    accent: 'bg-lichen-500 text-granite-950',
    success: 'bg-success-600 text-snow',
    warning: 'bg-warning-500 text-granite-950',
    danger: 'bg-danger-600 text-snow',
    info: 'bg-info-600 text-snow',
  },
}

const sizes: Record<BadgeSize, string> = {
  sm: 'gap-1 px-2 py-0.5 text-xs',
  md: 'gap-1.5 px-2.5 py-1 text-sm',
}

const iconSizes: Record<BadgeSize, number> = { sm: 12, md: 16 }

export function Badge({
  children,
  variant = 'neutral',
  appearance = 'soft',
  size = 'sm',
  icon: IconComponent,
  className = '',
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium whitespace-nowrap ${variants[appearance][variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {IconComponent && (
        <IconComponent size={iconSizes[size]} stroke={2} className="shrink-0" aria-hidden="true" />
      )}
      {children}
    </span>
  )
}
