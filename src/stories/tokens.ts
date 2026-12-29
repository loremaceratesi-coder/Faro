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
