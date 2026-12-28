# Auditoría del design system

Foto de los cuatro componentes de `src/components/` a 28 de diciembre de 2026 (versión `75e0533`). Los números de línea corresponden a esa versión y se moverán cuando cambie el código.

**En resumen**

- Hay 4 componentes. Todos tienen tamaños y todos menos Input tienen variantes.
- No hay ningún color hex ni medida en `px` escritos a mano: todo sale de Tailwind.
- Sí hay 22 colores de Tailwind escritos directamente dentro de los componentes. Faro DS-ds todavía no tiene nombres propios, así que cambiar el color principal obliga a tocar tres archivos.
- Los nombres `size`, `variant` e `icon` se repiten, pero no siempre significan lo mismo.

## 1. Inventario de componentes

En **negrita**, la opción que se aplica si no se elige ninguna.

| Componente | Archivo | Variantes (`variant`) | Tamaños (`size`) | Otras props propias |
| --- | --- | --- | --- | --- |
| Badge | `src/components/Badge.tsx` | **`neutral`**, `info`, `success`, `warning`, `danger` | `sm`, **`md`** | `icon` |
| Button | `src/components/Button.tsx` | **`primary`**, `secondary`, `ghost`, `danger` | `sm`, **`md`**, `lg` | `icon` |
| Card | `src/components/Card.tsx` | **`outline`**, `filled` | `sm`, **`md`**, `lg` | `title`, `titleAs` (`h2`, **`h3`**, `h4`), `icon`, `footer` |
| Input | `src/components/Input.tsx` | No tiene | `sm`, **`md`**, `lg` | `label` (obligatoria), `hint`, `error`, `icon` |

Todos aceptan además las props normales de su etiqueta HTML (`span`, `button`, `div` e `input`), con dos excepciones: `title` en Card y `size` en Input tienen un significado propio.

**Estados**

| Componente | Estados con aspecto propio |
| --- | --- |
| Badge | Ninguno |
| Button | Ratón encima, foco de teclado y desactivado |
| Card | Ninguno |
| Input | Foco de teclado, error y desactivado |

## 2. Colores, espaciados y radios de Tailwind

En los espaciados, cada unidad de Tailwind equivale a 4 px.

### Badge

| Qué | Valores |
| --- | --- |
| Color `neutral` | Fondo `neutral-100`, texto `neutral-800` |
| Color `info` | Fondo `sky-100`, texto `sky-900` |
| Color `success` | Fondo `green-100`, texto `green-900` |
| Color `warning` | Fondo `amber-100`, texto `amber-900` |
| Color `danger` | Fondo `red-100`, texto `red-900` |
| Espaciado `sm` | `px-2` (8 px), `py-0.5` (2 px), `gap-1` (4 px) |
| Espaciado `md` | `px-2.5` (10 px), `py-1` (4 px), `gap-1.5` (6 px) |
| Radio | `rounded-full` |

### Button

| Qué | Valores |
| --- | --- |
| Color `primary` | Degradado de `teal-700` a `teal-800`, texto `white`. Ratón encima: de `teal-800` a `teal-900` |
| Color `secondary` | Fondo `white`, borde `neutral-400`, texto `neutral-900`. Ratón encima: fondo `neutral-100` |
| Color `ghost` | Sin fondo, texto `teal-800`. Ratón encima: fondo `teal-50` |
| Color `danger` | Degradado de `red-700` a `red-800`, texto `white`. Ratón encima: de `red-800` a `red-900` |
| Color del foco | `teal-700`, también en `danger` |
| Espaciado `sm` | Alto `h-8` (32 px), `px-3` (12 px), `gap-1.5` (6 px) |
| Espaciado `md` | Alto `h-10` (40 px), `px-4` (16 px), `gap-2` (8 px) |
| Espaciado `lg` | Alto `h-12` (48 px), `px-6` (24 px), `gap-2` (8 px) |
| Radio | `rounded-full` |

### Card

| Qué | Valores |
| --- | --- |
| Color `outline` | Fondo `white`, borde `neutral-200` |
| Color `filled` | Fondo `neutral-100`, borde transparente |
| Colores comunes | Texto `neutral-900`, icono `teal-700`, línea del pie `neutral-200` |
| Espaciado `sm` | `p-4` (16 px) |
| Espaciado `md` | `p-6` (24 px) |
| Espaciado `lg` | `p-8` (32 px) |
| Espaciado de la cabecera | `mb-3` (12 px), `gap-2` (8 px) |
| Espaciado del pie | `mt-4` y `pt-4` (16 px cada uno) |
| Radio | `rounded-xl` (12 px) |

### Input

| Qué | Valores |
| --- | --- |
| Colores normales | Fondo `white`, borde `neutral-500`, texto `neutral-900`, texto de ejemplo e icono `neutral-500`, foco `teal-700` |
| Colores con error | Borde, foco y mensaje `red-700` |
| Colores desactivado | Fondo `neutral-100`, texto `neutral-500` |
| Colores alrededor del campo | Nombre `neutral-900`, ayuda `neutral-600` |
| Espaciado `sm` | Alto `h-8` (32 px), `px-3` (12 px). Con icono: `pl-9` (36 px), `pr-3` (12 px), icono en `left-3` (12 px) |
| Espaciado `md` | Alto `h-10` (40 px), `px-4` (16 px). Con icono: `pl-11` (44 px), `pr-4` (16 px), icono en `left-4` (16 px) |
| Espaciado `lg` | Alto `h-12` (48 px), `px-6` (24 px). Con icono: `pl-14` (56 px), `pr-6` (24 px), icono en `left-6` (24 px) |
| Espaciado del nombre y los mensajes | `mb-1.5` y `mt-1.5` (6 px). En el error, además, `gap-1` (4 px) y `mt-0.5` (2 px) |
| Radio | `rounded-full` |

## 3. Valores escritos a mano

### Hex y px

Ninguno. Tampoco hay valores a medida de Tailwind, como `w-[13px]`.

### Colores de Tailwind

Están escritos directamente en cada componente. Son 22 colores distintos, sin contar `transparent`.

| Archivo y línea | Colores | Dónde se usan |
| --- | --- | --- |
| `src/components/Badge.tsx:5` | `neutral-100`, `neutral-800` | Variante `neutral` |
| `src/components/Badge.tsx:6` | `sky-100`, `sky-900` | Variante `info` |
| `src/components/Badge.tsx:7` | `green-100`, `green-900` | Variante `success` |
| `src/components/Badge.tsx:8` | `amber-100`, `amber-900` | Variante `warning` |
| `src/components/Badge.tsx:9` | `red-100`, `red-900` | Variante `danger` |
| `src/components/Button.tsx:6` | `teal-700`, `teal-800`, `teal-900`, `white` | Variante `primary` |
| `src/components/Button.tsx:8` | `neutral-400`, `white`, `neutral-900`, `neutral-100` | Variante `secondary` |
| `src/components/Button.tsx:9` | `teal-800`, `teal-50` | Variante `ghost` |
| `src/components/Button.tsx:11` | `red-700`, `red-800`, `red-900`, `white` | Variante `danger` |
| `src/components/Button.tsx:42` | `teal-700` | Foco |
| `src/components/Card.tsx:5` | `neutral-200`, `white` | Variante `outline` |
| `src/components/Card.tsx:6` | `neutral-100` | Variante `filled` |
| `src/components/Card.tsx:43` | `neutral-900` | Texto |
| `src/components/Card.tsx:51` | `teal-700` | Icono |
| `src/components/Card.tsx:60` | `neutral-200` | Línea del pie |
| `src/components/Input.tsx:63` | `neutral-900` | Nombre del campo |
| `src/components/Input.tsx:71` | `neutral-500` | Icono |
| `src/components/Input.tsx:79` | `white`, `neutral-900`, `neutral-500`, `neutral-100` | Campo, texto de ejemplo y desactivado |
| `src/components/Input.tsx:81` | `red-700` | Borde y foco con error |
| `src/components/Input.tsx:82` | `neutral-500`, `teal-700` | Borde y foco normales |
| `src/components/Input.tsx:90` | `red-700` | Mensaje de error |
| `src/components/Input.tsx:101` | `neutral-600` | Texto de ayuda |

**Los que se repiten entre componentes**, y por tanto los primeros candidatos a tener nombre propio:

| Color | Componentes | Para qué se usa |
| --- | --- | --- |
| `teal-700` | Button, Card, Input | Color principal y foco |
| `neutral-900` | Button, Card, Input | Texto |
| `white` | Button, Card, Input | Fondo, y texto sobre color |
| `neutral-100` | Badge, Button, Card, Input | Fondo gris |
| `red-700` | Button, Input | Peligro y error |
| `red-900` | Badge, Button | Texto de peligro y botón con el ratón encima |

### Medidas de los iconos

No son clases de Tailwind, sino números sueltos que equivalen a px.

| Archivo y línea | Valor | Dónde se usa |
| --- | --- | --- |
| `src/components/Badge.tsx:13` | 12 | Tamaño `sm` |
| `src/components/Badge.tsx:14` | 16 | Tamaño `md` |
| `src/components/Button.tsx:15` | 16 | Tamaño `sm` |
| `src/components/Button.tsx:16` | 20 | Tamaño `md` |
| `src/components/Button.tsx:17` | 24 | Tamaño `lg` |
| `src/components/Card.tsx:50` | 24 | Icono del título, igual en todos los tamaños |
| `src/components/Input.tsx:12` | 16 | Tamaño `sm` |
| `src/components/Input.tsx:19` | 20 | Tamaño `md` |
| `src/components/Input.tsx:26` | 24 | Tamaño `lg` |
| `src/components/Input.tsx:93` | 16 | Icono del mensaje de error |

La serie 16, 20 y 24 está copiada en Button y en Input. Lo mismo pasa con las alturas `h-8`, `h-10` y `h-12` (`Button.tsx:15-17` e `Input.tsx:8`, `15` y `22`): si cambian en uno, hay que acordarse del otro.

## 4. Nombres que un agente no adivinaría

### Significan algo distinto de lo que parece

| Nombre | Qué supondría un agente | Qué hace en realidad |
| --- | --- | --- |
| `size` en Card | Cambia la tarjeta o su texto | Solo cambia el espacio interior. En Storybook, la historia se llama «Padding» |
| `size` en Input | Es el `size` de HTML, un número | Es `sm`, `md` o `lg`. El de HTML no se puede usar |
| `size` en Badge | Tiene `lg`, como los demás | Solo tiene `sm` y `md` |
| `title` en Card | Es el `title` de HTML, el texto que sale al dejar el ratón encima | Es el título visible, y solo admite texto |
| `icon` en todos | Recibe un icono ya montado: `icon={<IconPlus />}` | Recibe el icono sin montar: `icon={IconPlus}` |
| `icon` en Card | Se ve siempre | Solo se ve si hay `title` |
| `error` en Input | Es `true` o `false` | Es el texto del mensaje, y sustituye a `hint` |
| `className` en Input | Se aplica al campo | Se aplica a la caja que envuelve nombre, campo y mensaje |

### Tienen un nombre menos habitual

| Nombre | Otros nombres que probaría un agente |
| --- | --- |
| `titleAs` en Card | `as`, `headingLevel`, `level` |
| `hint` en Input | `helperText`, `description`, `help` |
| `danger` en Button y Badge | `destructive`, `error` |
| `ghost` en Button | `text`, `tertiary`, `link` |
| `outline` y `filled` en Card | `bordered`, `elevated`, `flat` |

### No coinciden entre componentes

- **El rojo tiene dos nombres:** es la variante `danger` en Button y Badge, pero la prop `error` en Input.
- **El aspecto con borde tiene dos nombres:** es `outline` en Card, pero `secondary` en Button.
- **`variant` mezcla tres ideas:** la importancia en Button, el significado en Badge y el aspecto en Card.

### No existen, aunque un agente las buscaría

| Lo que buscaría | Qué hay que hacer |
| --- | --- |
| `fullWidth` en Button | Usar `className="w-full"` |
| `iconPosition` o `iconRight` en Button | No se puede: el icono va siempre antes del texto |
| `loading` en Button | No existe |
| `header` en Card | Usar `title` e `icon`. Para el pie sí existe `footer` |
| `variant` en Input | No existe. El rojo se consigue con `error` |

### Comportamientos que conviene saber

- **Button no envía formularios por defecto.** Usa `type="button"`; para enviar hay que escribir `type="submit"`.
- **`className` añade clases, pero no siempre gana a las del componente.** En un Button `md`, que lleva `px-4`, `px-8` funciona y `px-2` no, porque manda el orden de Tailwind y no el de escritura.
- **En Input, pasar `aria-describedby` rompe el enlace con el mensaje.** Sustituye al que crea el componente, y los lectores de pantalla dejan de leer la ayuda o el error.
