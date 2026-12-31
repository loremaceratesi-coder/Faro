# Cómo se construye un token

Este es el manual de los tokens de Faro DS-ds. Un token es un valor visual con nombre propio, como un color o un espaciado. Todos se definen en [`tokens.json`](tokens.json), y cualquier token nuevo sigue esta estructura.

Las decisiones que hay detrás están en el [ADR-001](../docs/adr/001-alcance.md) y el [ADR-002](../docs/adr/002-tokens-en-json.md).

## Los tres niveles

| Nivel | Qué dice | A qué apunta | Ejemplo |
| --- | --- | --- | --- |
| `primitive` | Cómo es el valor | A nada: lleva el valor escrito | `primitive.color.brand.700` |
| `semantic` | Para qué se usa | A un `primitive` | `semantic.color.background.brand.default` |
| `component` | En qué parte de un componente se usa | A un `semantic` | `component.button.color.background.primary.default` |

Cada nivel solo apunta al de abajo, y siempre con un alias:

```text
component  →  semantic  →  primitive  →  valor
```

- Solo `primitive` lleva valores escritos, como `4px` o un color.
- `semantic` no apunta a otro `semantic`, ni `component` a otro `component`.
- `component` nunca se salta un nivel para apuntar a `primitive`. Si no hay un `semantic` que sirva, se crea primero.

Así, para cambiar el color de todas las acciones principales se toca un solo token `semantic`, y los componentes cambian con él.

## Cómo se nombran los colores

Los colores de `semantic` y `component` siguen esta fórmula:

```text
[category].[element].[role].[modifier].[state]
```

| Parte | Qué responde | Valores | ¿Se escribe siempre? |
| --- | --- | --- | --- |
| `category` | ¿Qué tipo de valor es? | `color` | Sí |
| `element` | ¿Qué se pinta? | `background`, `text`, `border`, `icon` | Sí |
| `role` | ¿Con qué intención? | `neutral`, `brand`, `info`, `success`, `warning`, `error`, `focus` | Sí |
| `modifier` | ¿Con cuánta fuerza? | `subtle`, `strong`, `inverted` | Solo si hace falta |
| `state` | ¿En qué momento? | `default`, `hover`, `pressed`, `focus`, `disabled` | Sí. En reposo es `default` |

Delante de la fórmula va el nivel. En `component` va también el nombre del componente, y la variante ocupa el lugar del `role`, como se explica en [Nivel component](#nivel-component):

| Token | Se lee |
| --- | --- |
| `semantic.color.background.brand.default` | Fondo de la acción principal, en reposo |
| `semantic.color.background.brand.hover` | Fondo de la acción principal, al pasar el cursor |
| `semantic.color.background.error.subtle.default` | Fondo suave de error, en reposo |
| `component.button.color.background.primary.hover` | Fondo del botón `primary`, al pasar el cursor |

- **El orden no cambia**, aunque falte el `modifier`.
- **El `state` se escribe siempre.** En DTCG un token no puede tener otros dentro: si existiera `brand` como token, no se podría crear después `brand.hover`.
- **Los nombres van en inglés y en minúsculas.** Si una parte tiene dos palabras, se unen con un guion, como `border-width`.
- **El nombre dice para qué sirve, no cómo se ve.** `error` vale; `red`, no.
- **Dos `role` menos evidentes:** `brand` es para la acción principal y para lo que lleva el color de la marca, y `focus`, para el contorno del elemento que tiene el foco. `focus` solo se usa como `role` en `border`; como `state`, solo en `component`.
- **El `modifier` solo se escribe si cambia la fuerza:**
  - `subtle` es para los fondos suaves y para los textos e iconos de apoyo.
  - `strong` es para un fondo gris más marcado y para el borde que delimita un control.
  - `inverted` es para lo que se invierte respecto a la página: en `neutral`, un fondo oscuro. En textos e iconos, el color que va sobre el fondo intenso de su mismo `role`.

Los colores de `primitive` no usan la fórmula, porque todavía no tienen un uso: se nombran con su escala y su tono, como `color.brand.700`. La excepción es `color.white`, que no tiene escala ni tono. La fórmula tampoco se aplica a los demás tipos de token, como espaciados o textos.

### Los demás tokens de semantic

| Grupo | Nombres | Ejemplo |
| --- | --- | --- |
| `typography` | `display`, `heading`, `title`, `body`, `label`, `caption`. Cada uno tiene `font-size`, `line-height` y `font-weight` | `semantic.typography.body.font-size` |
| `space` | `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl` | `semantic.space.md` |
| `radius` | `none`, `sm`, `md`, `lg`, `xl`, `full` | `semantic.radius.lg` |
| `border-width` | `default`, `strong`, `focus` | `semantic.border-width.focus` |
| `elevation` | `sm`, `md`, `lg` | `semantic.elevation.md` |

- **El `line-height`** apunta siempre a la escala de `primitive`, nunca a una proporción como `1.5`.
- **Las sombras de `elevation`** se montan con piezas de `primitive.shadow`: su `$value` lleva un alias en cada pieza.
- **No hay tokens de layout**, como anchos de columna o rejillas.

### Nivel component

Se escribe el nombre del componente delante y después la misma fórmula. En el lugar del `role` va la variante del componente, con el nombre que tenga en su prop `variant`:

```text
component.[componente].[category].[element].[variante].[modifier].[state]
```

Por ejemplo: `component.button.color.background.primary.hover` = `{semantic.color.background.brand.hover}`.

Si el componente no tiene variantes, como Input, se usa un `role` de la tabla.

El nombre del componente va en minúsculas y, si tiene varias palabras, separado por guiones (`date-picker`).

### Si falta un valor

Las listas de valores de la tabla son las únicas que se usan. Si necesitas uno nuevo (por ejemplo, un `state` `selected`), no lo inventes en el token: añádelo primero a la tabla de este manual, con su explicación, en la misma PR. Así el vocabulario no se llena de sinónimos (`error` y `danger`, `muted` y `subtle`…).

## El formato DTCG

DTCG es un formato estándar para guardar tokens que entienden distintas herramientas de diseño.

| Campo | Dónde va | Qué lleva |
| --- | --- | --- |
| `$value` | En cada token | El valor en `primitive`, o un alias en los otros dos niveles |
| `$description` | En cada token | Para qué sirve, en español y en una frase |
| `$type` | En el grupo, no en cada token. La excepción es `typography`, donde cada estilo mezcla medidas y pesos | El tipo de los tokens, como `color` o `dimension` |

**Los alias** se escriben entre llaves, con la ruta completa del token y empezando por el nivel: `{primitive.color.brand.700}`. La ruta termina siempre en un token, no en un grupo, y ese token es del mismo tipo.

### Ejemplo completo

El fondo del botón principal, de abajo arriba. El nombre de `component` es un ejemplo: ese nivel todavía no está en `tokens.json`.

```json
{
  "primitive": {
    "color": {
      "$type": "color",
      "brand": {
        "700": {
          "$value": { "colorSpace": "oklch", "components": [0.5285, 0.0911, 186.88] },
          "$description": "Tono principal de la marca."
        }
      }
    }
  },
  "semantic": {
    "color": {
      "$type": "color",
      "background": {
        "brand": {
          "default": {
            "$value": "{primitive.color.brand.700}",
            "$description": "Fondo de la acción principal, en reposo."
          }
        }
      }
    }
  },
  "component": {
    "button": {
      "color": {
        "$type": "color",
        "background": {
          "primary": {
            "default": {
              "$value": "{semantic.color.background.brand.default}",
              "$description": "Fondo del botón primary, en reposo."
            }
          }
        }
      }
    }
  }
}
```

### Errores frecuentes

| Mal | Bien | Por qué |
| --- | --- | --- |
| `"$value": "#067c74"` en `semantic` | `"$value": "{primitive.color.brand.700}"` | Solo `primitive` lleva valores escritos |
| `"$value": "{primitive.color.brand.700}"` en `component` | `"$value": "{semantic.color.background.brand.default}"` | Se salta un nivel |
| `"$value": "{color.brand.700}"` | `"$value": "{primitive.color.brand.700}"` | Falta el nivel en la ruta |
| `semantic.color.background.teal.default` | `semantic.color.background.brand.default` | El nombre dice cómo se ve, no para qué sirve |

## Antes de añadir un token

Antes de abrir la PR, comprueba que:

- [ ] No existe ya otro que sirva para lo mismo.
- [ ] Está en el nivel que le toca: `primitive`, `semantic` o `component`.
- [ ] Si es `primitive`, lleva el valor escrito. Si es `semantic` o `component`, es un alias al nivel de justo debajo.
- [ ] Si es un color de `semantic` o `component`, su nombre sigue la fórmula. Cada parte usa un valor de la tabla, o la PR añade el valor nuevo a este manual. En `component`, la variante va en el lugar del `role`.
- [ ] Tiene `$value` y `$description`, y la descripción explica para qué sirve.
- [ ] Su grupo tiene `$type` (en `typography`, el propio token) y, si es un alias, coincide con el del token al que apunta.
- [ ] El alias está escrito como `{ruta.del.token}`, con la ruta completa desde el nivel, y lleva a un token que existe.
- [ ] Si es un color, cumple el contraste de WCAG 2.2 AA con los colores con los que se combina: 4,5:1 para texto, y 3:1 para texto grande, bordes de controles, iconos con significado y foco. Lo desactivado no cuenta.

## Lo que hoy no cumple

- Falta el nivel `component`.
- Los componentes todavía no usan los tokens.
- Casi ningún token de `primitive` tiene `$description`: solo la tienen `white` y algunos grupos.
