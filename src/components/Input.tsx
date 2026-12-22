import { IconAlertCircle, type Icon } from '@tabler/icons-react'
import { useId, type ComponentProps } from 'react'

type InputSize = 'sm' | 'md' | 'lg'

// `size` ya existe en HTML con otro significado (ancho en letras): lo cambiamos por el nuestro.
type InputProps = Omit<ComponentProps<'input'>, 'size'> & {
  /** El nombre del campo. Es obligatorio para que siempre se sepa qué hay que escribir. */
  label: string
  /** Una ayuda breve debajo del campo. */
  hint?: string
  /** Mensaje de error. Si lo hay, el campo se pone en rojo y sustituye a la ayuda. */
  error?: string
  size?: InputSize
  /** Icono de Tabler, sin crear: `icon={IconSearch}`. */
  icon?: Icon
}

const sizes: Record<InputSize, { input: string; withIcon: string; iconLeft: string; icon: number }> = {
  sm: { input: 'h-8 px-2.5 text-sm', withIcon: 'h-8 pr-2.5 pl-8 text-sm', iconLeft: 'left-2.5', icon: 16 },
  md: { input: 'h-10 px-3 text-sm', withIcon: 'h-10 pr-3 pl-10 text-sm', iconLeft: 'left-3', icon: 18 },
  lg: { input: 'h-12 px-4 text-base', withIcon: 'h-12 pr-4 pl-12 text-base', iconLeft: 'left-4', icon: 20 },
}

export function Input({
  label,
  hint,
  error,
  size = 'md',
  icon: IconComponent,
  id,
  className = '',
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const hasMessage = Boolean(error || hint)
  const sizeStyles = sizes[size]

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={inputId} className="text-sm text-granite-800">
        {label}
      </label>

      <div className="relative">
        {IconComponent && (
          <IconComponent
            size={sizeStyles.icon}
            stroke={1.75}
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-granite-500 ${sizeStyles.iconLeft}`}
            aria-hidden="true"
          />
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : invalid}
          aria-describedby={[describedBy, hasMessage && messageId].filter(Boolean).join(' ') || undefined}
          className={`w-full rounded-lg border bg-snow text-granite-900 placeholder:text-granite-500 focus:outline-2 focus:-outline-offset-1 disabled:cursor-not-allowed disabled:bg-granite-100 disabled:text-granite-500 ${
            error ? 'border-danger-600 focus:outline-danger-600' : 'border-granite-500 focus:outline-forest-600'
          } ${IconComponent ? sizeStyles.withIcon : sizeStyles.input}`}
          {...props}
        />
      </div>

      {hasMessage && (
        <p
          id={messageId}
          className={`flex items-start gap-1 text-sm ${error ? 'text-danger-600' : 'text-granite-600'}`}
        >
          {error && <IconAlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />}
          {error || hint}
        </p>
      )}
    </div>
  )
}
