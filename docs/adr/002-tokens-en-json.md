# ADR-002 · Los tokens se definen en tokens.json

## Estado

Propuesto el 29 de diciembre de 2026.

Decide: Lorena A.

## Contexto

El [ADR-001](001-alcance.md) dice, en el principio 1, que los tokens se definen en `src/index.css`. Ese archivo solo sirve para la web. Los tokens hacen falta también en otros sitios, como la página de Storybook que los enseña, y conviene guardarlos en un formato que lean otras herramientas de diseño.

## Decisión

- Los tokens se definen en un solo archivo, `tokens/tokens.json`, en el formato estándar DTCG.
- La primera capa es `primitive`: valores base, sin significado. Salen de Tailwind, salvo la escala `brand` y la fuente Lato, que son de la marca.
- El resto del principio 1 no cambia: todo valor visual sale de un token.

## Consecuencias

- Donde el ADR-001 dice `src/index.css` como lugar de los tokens, se lee `tokens/tokens.json`.
- Tailwind no lee este archivo por sí solo. Falta decidir cómo llegan los tokens a los componentes, y hasta entonces siguen sin usarlos.
- Nadie copia los valores a mano en otro sitio: Storybook los lee del archivo.
