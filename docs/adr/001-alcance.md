# ADR-001 · Alcance y principios

## Estado

Aceptado el 29 de diciembre de 2026. El [ADR-002](002-tokens-en-json.md) cambia dónde se definen los tokens.

Autora: Lorena A.

## Contexto

Faro DS-ds es el design system de Faro Ejercicio, una app de salud con un panel de datos y métricas. Es una web hecha con React, con una sola marca, componentes propios, Tailwind para los estilos y los iconos de Tabler Icons.

Hoy hay cuatro componentes: Badge, Button, Card e Input. La [auditoría](../audit.md) encontró una buena base y varios huecos:

- **Los componentes funcionan.** En la primera pantalla se usaron todos sin inventar ninguna prop ni variante.
- **Los valores visuales no tienen nombre propio.** Hay 22 colores de Tailwind escritos dentro de los componentes. Para cambiar el color principal hay que tocar tres archivos.
- **Sin normas, se decide a ojo.** La primera pantalla repitió colores, eligió espaciados sin criterio y montó a mano los mensajes y el estado vacío, porque no había componente.
- **Los nombres se mezclan.** La pantalla usó nombres en español junto a los de los componentes, que están en inglés.
- **La accesibilidad se escapa a simple vista.** La pantalla parecía correcta, pero un lector de pantalla no lee el aviso médico al entrar en el campo.

Faltaba decidir qué cubre el design system y qué normas siguen las personas y los agentes de IA que trabajan en él.

## Decisión

### Alcance

**Dentro**

- La web de Faro Ejercicio, en React, también cuando se abre desde el móvil.
- Una sola marca.
- Los tokens, es decir, los nombres propios de los valores visuales.
- Los componentes, incluidos los que necesite el panel de datos y métricas.

**Fuera**

- Las apps móviles nativas.
- Varias marcas o temas para otros productos.

**Sin decidir**

- El modo oscuro, la biblioteca en Figma y cómo se harán los gráficos del panel. Cada uno tendrá su propio ADR cuando haga falta.

### Principios

1. **Todo valor visual sale de un token.** Colores, espaciados, radios, tamaños de texto y tamaños de icono. Los tokens se definen en un solo archivo, `src/index.css`.
2. **Los componentes son propios y se usan, no se copian.** Se escriben con React y se estilan con Tailwind usando tokens. No se instalan ni se usan otras librerías de componentes (MUI, Chakra, etc.). Los iconos son solo de Tabler Icons.
3. **Ningún componente nuevo se crea sin preguntar a Lorena.** Vale para personas y para agentes. Su aprobación queda anotada en `docs/componentes.md`.
4. **La accesibilidad sigue WCAG 2.2 AA.** Como mínimo, siempre: textos con contraste suficiente, uso completo con el teclado, botones y campos con nombre, y avisos, ayudas y errores unidos a su campo.
5. **Los nombres del código van en inglés, y el resto en español.** En inglés: componentes, props, variantes, sus valores y tokens. En español: los textos de la app y la documentación.

### Cómo se comprueba cada principio

Un cambio cumple este ADR si pasa las cinco filas.

| Principio | Revisando el código | Mirándolo en Storybook |
| --- | --- | --- |
| 1. Tokens | En `src/components/`, `src/screens/` y `src/App.tsx`, cada color, espaciado, radio y tamaño es un token definido en `src/index.css`. No hay colores de la paleta de Tailwind (`teal-700`), hex, `px` ni medidas a medida (`max-w-[85%]`) | No hace falta |
| 2. Componentes propios | El cambio no añade ninguna librería de componentes en `package.json`. Todos los iconos que se importan salen de Tabler Icons (`@tabler/icons-react`). En `src/screens/` no hay `<button>` ni `<input>`, ni fondos, bordes o radios puestos a mano: para eso están los componentes | No hace falta |
| 3. Preguntar a Lorena | Cada componente de `src/components/` tiene su fila en `docs/componentes.md`, con la fecha en que Lorena lo aprobó | La página Status enseña esa misma tabla, sin ningún componente por aprobar |
| 4. Accesibilidad | En componentes y pantallas, cada campo y cada botón tiene un nombre, y cada aviso, ayuda o error sobre un campo está unido a él con `aria-describedby` | En las historias de cada componente, el contraste medido con el inspector del navegador es de al menos 4,5 en los textos (3 en los grandes), sin contar lo desactivado. Con el tabulador se llega a todo lo que se puede usar y se ve dónde está el foco |
| 5. Idioma | No hay nombres en español en componentes, props, variantes, sus valores ni tokens | No hay textos en inglés en los ejemplos, salvo los nombres de las variantes y los tamaños |

## Consecuencias

**Lo que ganamos**

- Cambiar un color, un radio o un espaciado se hará en un solo sitio.
- Las pantallas se parecerán entre sí, las haga quien las haga.
- Cada PR se podrá revisar con las mismas cinco comprobaciones.

**Lo que cuesta**

- Antes de seguir con más pantallas hay que definir los tokens.
- Preguntar siempre que falte un componente hace que el trabajo espere a Lorena. Si llega a frenar demasiado, se revisará en otro ADR.
- Estas comprobaciones no demuestran por sí solas que se cumpla todo WCAG 2.2 AA. Conviene probar también las pantallas completas y con un lector de pantalla real.

**Lo que hoy no cumple**

- **Principio 1:** los cuatro componentes, la pantalla de asistente (`src/screens/antes.tsx`) y el menú de `src/App.tsx`. Todavía no hay ningún token.
- **Principio 3:** `docs/componentes.md` todavía no tiene la fecha de aprobación de los cuatro componentes.
- **Principio 4:** el aviso médico de la pantalla de asistente no está unido a su campo.
- **Principio 5:** `'asistente'` y `'persona'`, en la pantalla de asistente.

El punto de partida está guardado en la rama `antes`, para comparar cuando se apliquen las normas.

**Lo que viene después**

1. Definir los tokens, empezando por los colores.
2. Aplicarlos a los cuatro componentes.
3. Decidir con Lorena los componentes que faltan, empezando por los mensajes y el estado vacío.
4. Repetir la pantalla de asistente con las normas y compararla con la de la rama `antes`.
