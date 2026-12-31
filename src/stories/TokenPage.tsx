// Piezas para montar las páginas de tokens de Storybook. No son componentes de la app.
import { Unstyled } from '@storybook/addon-docs/blocks'
import { Fragment, useId, type CSSProperties, type ReactNode } from 'react'
import { listTokens, primitive, toCss, type SemanticToken, type Token } from './tokens'

const { color, spacing, radius } = primitive
const size = primitive['font-size']
const weight = primitive['font-weight']
const lineHeight = primitive['line-height']
const border = `${toCss(primitive['border-width']['1'].$value)} solid ${toCss(color.slate['200'].$value)}`

const styles = {
  page: {
    fontFamily: toCss(primitive['font-family'].sans.$value),
    fontSize: toCss(size.base.$value),
    lineHeight: toCss(lineHeight['600'].$value),
    color: toCss(color.slate['900'].$value),
  },
  h1: {
    fontSize: toCss(size['4xl'].$value),
    lineHeight: toCss(lineHeight['1000'].$value),
    fontWeight: weight['700'].$value,
  },
  h2: {
    fontSize: toCss(size['2xl'].$value),
    lineHeight: toCss(lineHeight['800'].$value),
    fontWeight: weight['700'].$value,
    marginTop: toCss(spacing['1200'].$value),
    paddingTop: toCss(spacing['600'].$value),
    borderTop: border,
  },
  h3: {
    fontSize: toCss(size.lg.$value),
    lineHeight: toCss(lineHeight['700'].$value),
    fontWeight: weight['600'].$value,
    marginTop: toCss(spacing['800'].$value),
  },
  text: {
    color: toCss(color.slate['600'].$value),
    marginTop: toCss(spacing['200'].$value),
  },
  scroll: {
    overflowX: 'auto',
    marginTop: toCss(spacing['400'].$value),
    border,
    borderRadius: toCss(radius['200'].$value),
  },
  table: { width: '100%', minWidth: 600, tableLayout: 'fixed', textAlign: 'left' },
  head: {
    padding: `${toCss(spacing['200'].$value)} ${toCss(spacing['400'].$value)}`,
    background: toCss(color.slate['50'].$value),
    fontSize: toCss(size.sm.$value),
    fontWeight: weight['600'].$value,
    color: toCss(color.slate['600'].$value),
  },
  cell: {
    padding: `${toCss(spacing['300'].$value)} ${toCss(spacing['400'].$value)}`,
    borderTop: border,
    fontSize: toCss(size.sm.$value),
    fontWeight: weight['400'].$value,
    overflowWrap: 'anywhere',
  },
  name: { fontWeight: weight['700'].$value },
  value: { color: toCss(color.slate['600'].$value) },
} satisfies Record<string, CSSProperties>

type PageProps = { title: string; description: ReactNode; children: ReactNode }

/** Página con la tipografía de Faro DS-ds. */
export function Page({ title, description, children }: PageProps) {
  return (
    <Unstyled>
      <div style={styles.page}>
        <h1 style={styles.h1}>{title}</h1>
        <p style={styles.text}>{description}</p>
        {children}
      </div>
    </Unstyled>
  )
}

type SectionProps = {
  title: string
  description?: ReactNode
  /** `3` para las secciones que van dentro de otra. */
  level?: 2 | 3
  children: ReactNode
}

export function Section({ title, description, level = 2, children }: SectionProps) {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <section>
      <Heading style={level === 2 ? styles.h2 : styles.h3}>{title}</Heading>
      {description && <p style={styles.text}>{description}</p>}
      {children}
    </section>
  )
}

type TableProps = {
  /** Lo que lee un lector de pantalla para presentar la tabla. */
  label: string
  /** Títulos de las tres columnas. */
  headers: [string, string, string]
  /** Las filas. */
  children: ReactNode
}

function Table({ label, headers, children }: TableProps) {
  const id = useId()
  return (
    <div style={styles.scroll} role="region" aria-labelledby={id} tabIndex={0}>
      <table style={styles.table}>
        <caption id={id} className="sr-only">
          {label}
        </caption>
        <colgroup>
          <col style={{ width: '30%' }} />
          <col style={{ width: '30%' }} />
          <col style={{ width: '40%' }} />
        </colgroup>
        <thead>
          <tr>
            {headers.map((title) => (
              <th key={title} scope="col" style={styles.head}>
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

type TokenTableProps = {
  /** Lo que lee un lector de pantalla para presentar la tabla. */
  label: string
  /** Grupo de `primitive`. */
  group: object
  /** Ruta del grupo, como `color.brand`. */
  path: string
  /** Añade el valor en píxeles a las medidas en rem. */
  showPixels?: boolean
  /** Dibuja la muestra de cada token. */
  children: (token: Token) => ReactNode
}

export function TokenTable({ label, group, path, showPixels, children }: TokenTableProps) {
  return (
    <Table label={label} headers={['Token', 'Valor', 'Muestra']}>
      {listTokens(group).map((token) => (
        <tr key={token.name}>
          <th scope="row" style={styles.cell}>
            <span style={styles.value}>{path}.</span>
            <span style={styles.name}>{token.name}</span>
          </th>
          <td style={{ ...styles.cell, ...styles.value }}>
            {token.text}
            {showPixels && ` (${parseFloat(token.css) * 16}px)`}
          </td>
          <td style={styles.cell}>{children(token)}</td>
        </tr>
      ))}
    </Table>
  )
}

type SemanticTableProps = {
  /** Lo que lee un lector de pantalla para presentar la tabla. */
  label: string
  /** Una fila por muestra, con los tokens que usa. Casi siempre es uno. */
  rows: SemanticToken[][]
  /** Dibuja la muestra de cada fila. */
  children: (...tokens: SemanticToken[]) => ReactNode
}

/** Tabla de tokens de `semantic`, con el primitivo al que apunta cada uno. */
export function SemanticTable({ label, rows, children }: SemanticTableProps) {
  return (
    <Table label={label} headers={['Token', 'Apunta a', 'Muestra']}>
      {rows.map((row) => (
        <tr key={row[0].name}>
          <th scope="row" style={styles.cell}>
            {row.map(({ name }) => (
              <div key={name} style={styles.name}>
                {name.split('.').map((part, index) => (
                  <Fragment key={index}>
                    {index > 0 && '.'}
                    <wbr />
                    {part}
                  </Fragment>
                ))}
              </div>
            ))}
            {row.length === 1 && <div style={styles.value}>{row[0].description}</div>}
          </th>
          <td style={{ ...styles.cell, ...styles.value }}>
            {row.flatMap(({ name, primitives }) =>
              primitives.map(({ piece, path }) => (
                <div key={`${name}.${piece ?? ''}`}>
                  {piece && `${piece}: `}
                  {path}
                </div>
              )),
            )}
          </td>
          <td style={styles.cell}>{children(...row)}</td>
        </tr>
      ))}
    </Table>
  )
}
