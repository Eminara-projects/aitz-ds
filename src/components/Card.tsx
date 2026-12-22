import type { Icon } from '@tabler/icons-react'
import type { ComponentProps, ReactNode } from 'react'

type CardVariant = 'outlined' | 'elevated' | 'filled'
type CardPadding = 'sm' | 'md' | 'lg'

// `title` ya existe en HTML (el texto que sale al pasar el ratón): lo cambiamos por el nuestro.
type CardProps = Omit<ComponentProps<'div'>, 'title'> & {
  title?: ReactNode
  /** Una línea de apoyo debajo del título. */
  description?: ReactNode
  /** Icono de Tabler junto al título, sin crear: `icon={IconMountain}`. Solo se ve si hay `title`. */
  icon?: Icon
  /** Zona inferior, pensada para botones o datos secundarios. */
  footer?: ReactNode
  /** Cómo se separa la tarjeta del fondo: con borde, con sombra o con color. */
  variant?: CardVariant
  /** El aire que hay por dentro. */
  padding?: CardPadding
}

const variants: Record<CardVariant, string> = {
  outlined: 'border border-granite-200 bg-snow',
  elevated: 'bg-snow shadow-md ring-1 ring-black/5',
  filled: 'bg-granite-100',
}

const paddings: Record<CardPadding, string> = {
  sm: 'gap-3 p-4',
  md: 'gap-4 p-6',
  lg: 'gap-6 p-8',
}

export function Card({
  title,
  description,
  icon: IconComponent,
  footer,
  variant = 'outlined',
  padding = 'md',
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`flex flex-col rounded-xl text-granite-800 ${variants[variant]} ${paddings[padding]} ${className}`}
      {...props}
    >
      {(title || description) && (
        <div>
          {title && (
            <h3 className="flex items-start gap-2 text-lg font-semibold text-granite-900">
              {IconComponent && (
                <IconComponent
                  size={22}
                  stroke={1.75}
                  className="mt-0.5 shrink-0 text-forest-700"
                  aria-hidden="true"
                />
              )}
              {title}
            </h3>
          )}
          {description && <p className="mt-1 text-sm text-granite-600">{description}</p>}
        </div>
      )}
      {children && <div>{children}</div>}
      {/* mt-auto deja el pie abajo cuando varias tarjetas en fila tienen la misma altura */}
      {footer && <div className="mt-auto flex flex-wrap items-center gap-2">{footer}</div>}
    </div>
  )
}
