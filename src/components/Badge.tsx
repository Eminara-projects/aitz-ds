import type { Icon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

type BadgeVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info'
type BadgeSize = 'sm' | 'md'

type BadgeProps = ComponentProps<'span'> & {
  /** El texto de la etiqueta. */
  children: ReactNode
  /** Qué tipo de información da. El color acompaña al texto, no lo sustituye. */
  variant?: BadgeVariant
  size?: BadgeSize
  /** Icono de Tabler, sin crear: `icon={IconCheck}`. */
  icon?: Icon
}

const variants: Record<BadgeVariant, string> = {
  neutral: 'bg-stone-100 text-stone-700 ring-stone-300',
  success: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  warning: 'bg-amber-50 text-amber-800 ring-amber-300',
  danger: 'bg-red-50 text-red-800 ring-red-200',
  info: 'bg-sky-50 text-sky-800 ring-sky-200',
}

const sizes: Record<BadgeSize, string> = {
  sm: 'gap-1 px-2 py-0.5 text-xs',
  md: 'gap-1.5 px-2.5 py-1 text-sm',
}

const iconSizes: Record<BadgeSize, number> = { sm: 12, md: 16 }

export function Badge({
  children,
  variant = 'neutral',
  size = 'sm',
  icon: IconComponent,
  className = '',
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium whitespace-nowrap ring-1 ring-inset ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {IconComponent && (
        <IconComponent size={iconSizes[size]} stroke={2} className="shrink-0" aria-hidden="true" />
      )}
      {children}
    </span>
  )
}
