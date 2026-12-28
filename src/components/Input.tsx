import { useId } from 'react'
import type { ComponentProps } from 'react'
import { IconAlertCircle } from '@tabler/icons-react'
import type { Icon } from '@tabler/icons-react'

const sizes = {
  sm: {
    input: 'h-8 text-sm',
    padding: 'px-3',
    iconPadding: 'pr-3 pl-9',
    iconPosition: 'left-3',
    icon: 16,
  },
  md: {
    input: 'h-10 text-base',
    padding: 'px-4',
    iconPadding: 'pr-4 pl-11',
    iconPosition: 'left-4',
    icon: 20,
  },
  lg: {
    input: 'h-12 text-lg',
    padding: 'px-6',
    iconPadding: 'pr-6 pl-14',
    iconPosition: 'left-6',
    icon: 24,
  },
}

type InputProps = Omit<ComponentProps<'input'>, 'size'> & {
  /** Nombre del campo. Es obligatorio para que siempre se sepa qué hay que escribir. */
  label: string
  /** Tamaño del campo. */
  size?: keyof typeof sizes
  /** Texto de ayuda bajo el campo. */
  hint?: string
  /** Mensaje de error. Pone el campo en rojo y sustituye al texto de ayuda. */
  error?: string
  /** Icono de Tabler que se muestra dentro del campo, a la izquierda. */
  icon?: Icon
}

/** Campo de texto de bordes redondeados, a juego con los botones. */
export default function Input({
  label,
  size = 'md',
  hint,
  error,
  icon: IconComponent,
  id,
  'aria-describedby': describedBy,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const styles = sizes[size]
  // Une la descripción que venga de fuera con la ayuda o el error, para que se lean las dos.
  const descriptionIds =
    [describedBy, (error || hint) && messageId].filter(Boolean).join(' ') ||
    undefined

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-neutral-900"
      >
        {label}
      </label>
      <div className="relative">
        {IconComponent && (
          <IconComponent
            size={styles.icon}
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-neutral-500 ${styles.iconPosition}`}
            aria-hidden="true"
          />
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={descriptionIds}
          className={`w-full rounded-full border bg-white text-neutral-900 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-1 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500 ${
            error
              ? 'border-red-700 focus-visible:outline-red-700'
              : 'border-neutral-500 focus-visible:outline-teal-700'
          } ${styles.input} ${IconComponent ? styles.iconPadding : styles.padding}`}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={messageId}
          className="mt-1.5 flex items-start gap-1 text-sm text-red-700"
        >
          <IconAlertCircle
            size={16}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          {error}
        </p>
      ) : (
        hint && (
          <p id={messageId} className="mt-1.5 text-sm text-neutral-600">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
