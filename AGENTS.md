# AGENTS.md

Manual que hay que leer antes de cada tarea en este repositorio.

## Qué es

Faro DS-ds, mi design system para Faro Ejercicio, la app de salud.

## Tecnología

- **Base:** React con TypeScript y Vite.
- **Estilos:** Tailwind.
- **Iconos:** Tabler Icons.
- **Componentes:** los creamos desde cero, sin ninguna librería de componentes.

## Cómo trabajamos

- En español.
- Siempre en una rama con PR, nunca directamente en `main`.
- Explicando los cambios sin jerga.
- Si cambia `package.json`, se actualiza `package-lock.json` en la misma PR.

## Decisiones

- Las decisiones del design system viven en `docs/adr/`.
- Se leen antes de proponer cualquier cambio que afecte al alcance o a los principios.
- Nunca se contradicen sin escribir un ADR nuevo.
- Cada ADR nuevo se apunta en esta sección en la misma PR.

ADR escritos:

- [ADR-001 · Alcance y principios](docs/adr/001-alcance.md)
- [ADR-002 · Los tokens se definen en tokens.json](docs/adr/002-tokens-en-json.md)
