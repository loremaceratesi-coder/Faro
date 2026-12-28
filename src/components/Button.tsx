import type { ComponentProps } from 'react'
import type { Icon } from '@tabler/icons-react'

const variants = {
  primary: 'border-transparent bg-teal-700 text-white enabled:hover:bg-teal-800',
  secondary:
    'border-neutral-400 bg-white text-neutral-900 enabled:hover:bg-neutral-100',
  ghost: 'border-transparent text-teal-800 enabled:hover:bg-teal-50',
  danger: 'border-transparent bg-red-700 text-white enabled:hover:bg-red-800',
}

const sizes = {
  sm: { button: 'h-8 gap-1.5 px-3 text-sm', icon: 16 },
  md: { button: 'h-10 gap-2 px-4 text-base', icon: 20 },
  lg: { button: 'h-12 gap-2 px-6 text-lg', icon: 24 },
}

type ButtonProps = ComponentProps<'button'> & {
  /** Importancia del botón. */
  variant?: keyof typeof variants
  /** Tamaño. */
  size?: keyof typeof sizes
  /** Icono de Tabler que se muestra antes del texto. */
  icon?: Icon
}

export default function Button({
  variant = 'primary',
  size = 'md',
  icon: IconComponent,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg border font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size].button} ${className}`}
      {...props}
    >
      {IconComponent && (
        <IconComponent
          size={sizes[size].icon}
          className="shrink-0"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  )
}
