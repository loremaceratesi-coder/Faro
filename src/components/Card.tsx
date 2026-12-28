import type { ComponentProps, ReactNode } from 'react'
import type { Icon } from '@tabler/icons-react'

const variants = {
  outline: 'border-neutral-200 bg-white',
  filled: 'border-transparent bg-neutral-100',
}

const sizes = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

type CardProps = Omit<ComponentProps<'div'>, 'title'> & {
  /** Título de la tarjeta. */
  title?: string
  /** Nivel del título dentro de la página. No cambia su aspecto. */
  titleAs?: 'h2' | 'h3' | 'h4'
  /** Icono de Tabler que acompaña al título. Sin título no se muestra. */
  icon?: Icon
  /** Aspecto: con borde o con fondo gris. */
  variant?: keyof typeof variants
  /** Espacio entre el borde y el contenido. */
  size?: keyof typeof sizes
  /** Zona inferior, separada por una línea. Por ejemplo, para botones. */
  footer?: ReactNode
}

export default function Card({
  title,
  titleAs: Title = 'h3',
  icon: IconComponent,
  variant = 'outline',
  size = 'md',
  footer,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-xl border text-neutral-900 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {title && (
        <div className="mb-3 flex items-center gap-2">
          {IconComponent && (
            <IconComponent
              size={24}
              className="shrink-0 text-teal-700"
              aria-hidden="true"
            />
          )}
          <Title className="text-lg font-semibold">{title}</Title>
        </div>
      )}
      {children}
      {footer && (
        <div className="mt-4 border-t border-neutral-200 pt-4">{footer}</div>
      )}
    </div>
  )
}
