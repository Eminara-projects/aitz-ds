import type { Icon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = Omit<ComponentProps<'button'>, 'children'> & {
  /** Cuánto destaca el botón y para qué sirve. */
  variant?: ButtonVariant
  size?: ButtonSize
} & (
    | {
        /** El texto del botón. Sin texto, el botón es solo el icono. */
        children: ReactNode
        /** Icono de Tabler, sin crear: `icon={IconPlus}`. */
        icon?: Icon
        iconPosition?: 'left' | 'right'
      }
    | {
        // Solo icono: `aria-label` es obligatorio, porque es lo que leen los lectores de pantalla
        children?: undefined
        icon: Icon
        iconPosition?: undefined
        'aria-label': string
      }
  )

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-forest-700 text-snow enabled:hover:bg-forest-800 enabled:active:bg-forest-900',
  secondary:
    'border border-granite-300 bg-snow text-granite-800 enabled:hover:bg-granite-100 enabled:active:bg-granite-200',
  ghost: 'text-forest-700 enabled:hover:bg-forest-100 enabled:active:bg-forest-200',
  danger: 'bg-danger-600 text-snow enabled:hover:bg-danger-700 enabled:active:bg-danger-800',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-3 text-sm',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2 px-6 text-base',
}

// Con solo el icono, el botón es cuadrado y mantiene la altura de su tamaño
const iconOnlySizes: Record<ButtonSize, string> = { sm: 'size-8', md: 'size-10', lg: 'size-12' }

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
  const isIconOnly = children === undefined
  const icon = IconComponent && (
    <IconComponent size={iconSizes[size]} stroke={2} className="shrink-0" aria-hidden="true" />
  )

  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center rounded-lg font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${isIconOnly ? iconOnlySizes[size] : sizes[size]} ${className}`}
      {...props}
    >
      {iconPosition === 'left' && icon}
      {children}
      {iconPosition === 'right' && icon}
    </button>
  )
}
