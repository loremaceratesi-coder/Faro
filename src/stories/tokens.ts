// Lee tokens/tokens.json y prepara los valores para las historias.
// Aquí no se escribe ningún valor: se cambian en tokens.json.
import tokens from '../../tokens/tokens.json'

export const primitive = tokens.primitive

type Dimension = { value: number; unit: string }
type Color = { colorSpace: string; components: number[]; alpha?: number }
type TokenValue = string | number | string[] | Dimension | Color

export type Token = {
  /** Nombre dentro de su grupo, como `700`. */
  name: string
  /** Valor para enseñar, como `4px`. */
  text: string
  /** Valor para usar en un estilo. */
  css: string
}

/** El valor para usarlo en un estilo: `4px`, `oklch(…)`, `Lato, "Segoe UI"`… */
export function toCss(value: TokenValue): string {
  if (Array.isArray(value)) {
    return value.map((name) => (name.includes(' ') ? `"${name}"` : name)).join(', ')
  }
  if (typeof value !== 'object') return String(value)
  if ('unit' in value) return `${value.value}${value.unit}`

  const alpha = value.alpha === undefined ? '' : ` / ${value.alpha * 100}%`
  if (value.colorSpace === 'oklch') return `oklch(${value.components.join(' ')}${alpha})`
  return `rgb(${value.components.map((part) => part * 255).join(' ')}${alpha})`
}

/** Los tokens de un grupo. Las medidas van de menor a mayor. */
export function listTokens(group: object): Token[] {
  const size = (value: TokenValue) =>
    typeof value === 'object' && 'unit' in value ? value.value : 0

  return Object.entries(group)
    .filter(([name]) => !name.startsWith('$'))
    .map(([name, token]) => ({ name, value: token.$value as TokenValue }))
    .sort((a, b) => size(a.value) - size(b.value))
    .map(({ name, value }) => ({
      name,
      text: Array.isArray(value) ? value.join(', ') : toCss(value),
      css: toCss(value),
    }))
}

export type SemanticToken = {
  /** Ruta sin el nivel, como `color.text.neutral.default`. */
  name: string
  description: string
  /** Los primitivos a los que apunta. Una sombra tiene varios, uno por pieza. */
  primitives: { piece?: string; path: string }[]
  /** Valor para usar en un estilo. */
  css: string
}

type Node = { [key: string]: unknown }

function find(path: string): Node {
  return path.split('.').reduce<Node>((node, key) => {
    if (!(key in node)) throw new Error(`No existe el token ${path}`)
    return node[key] as Node
  }, tokens)
}

const toPath = (alias: string) => alias.slice(1, -1)

const resolve = (alias: string) => toCss(find(toPath(alias)).$value as TokenValue)

function readSemantic(name: string, token: Node): SemanticToken {
  const description = token.$description as string
  const value = token.$value as string | Record<string, string>
  if (typeof value === 'string') {
    return { name, description, primitives: [{ path: toPath(value) }], css: resolve(value) }
  }
  const { offsetX, offsetY, blur, spread, color } = value
  return {
    name,
    description,
    primitives: Object.entries(value).map(([piece, alias]) => ({ piece, path: toPath(alias) })),
    css: [offsetX, offsetY, blur, spread, color].map(resolve).join(' '),
  }
}

/** Todos los tokens de una parte de `semantic`, como `color.text`, en el orden del archivo. */
export function listSemantic(path: string): SemanticToken[] {
  const walk = (name: string, node: Node): SemanticToken[] =>
    '$value' in node
      ? [readSemantic(name, node)]
      : Object.entries(node)
          .filter(([key]) => !key.startsWith('$'))
          .flatMap(([key, child]) => walk(`${name}.${key}`, child as Node))
  return walk(path, find(`semantic.${path}`))
}

/** El valor de un token de `semantic` para usarlo en un estilo. */
export function semanticCss(name: string): string {
  return readSemantic(name, find(`semantic.${name}`)).css
}
