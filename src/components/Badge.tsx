import type { ComponentProps } from 'react'
import type { Icon } from '@tabler/icons-react'

const variants = {
  neutral: 'bg-neutral-100 text-neutral-800',
  info: 'bg-sky-100 text-sky-900',
  success: 'bg-green-100 text-green-900',
  warning: 'bg-amber-100 text-amber-900',
  danger: 'bg-red-100 text-red-900',
}

const sizes = {
  sm: { badge: 'gap-1 px-2 py-0.5 text-xs', icon: 12 },
  md: { badge: 'gap-1.5 px-2.5 py-1 text-sm', icon: 16 },
}

type BadgeProps = ComponentProps<'span'> & {
  /** Significado de la etiqueta. */
  variant?: keyof typeof variants
  /** Tamaño. */
  size?: keyof typeof sizes
  /** Icono de Tabler que se muestra antes del texto. */
  icon?: Icon
}

export default function Badge({
  variant = 'neutral',
  size = 'md',
  icon: IconComponent,
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium whitespace-nowrap ${variants[variant]} ${sizes[size].badge} ${className}`}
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
    </span>
  )
}
