import type { Icon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = ComponentProps<'button'> & {
  /** El texto del botón. */
  children: ReactNode
  /** Cuánto destaca el botón y para qué sirve. */
  variant?: ButtonVariant
  size?: ButtonSize
  /** Icono de Tabler, sin crear: `icon={IconPlus}`. */
  icon?: Icon
  iconPosition?: 'left' | 'right'
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-emerald-800 text-white enabled:hover:bg-emerald-900 enabled:active:bg-emerald-950',
  secondary:
    'border border-stone-300 bg-white text-stone-800 enabled:hover:bg-stone-100 enabled:active:bg-stone-200',
  ghost: 'text-emerald-800 enabled:hover:bg-emerald-50 enabled:active:bg-emerald-100',
  danger: 'bg-red-700 text-white enabled:hover:bg-red-800 enabled:active:bg-red-900',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-3 text-sm',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2 px-6 text-base',
}

const iconSizes: Record<ButtonSize, number> = { sm: 16, md: 18, lg: 20 }

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: IconComponent,
  iconPosition = 'left',
  // Sin esto, un botón dentro de un formulario lo enviaría aunque no toque.
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  const icon = IconComponent && (
    <IconComponent size={iconSizes[size]} stroke={2} className="shrink-0" aria-hidden="true" />
  )

  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center rounded-lg font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {iconPosition === 'left' && icon}
      {children}
      {iconPosition === 'right' && icon}
    </button>
  )
}
