# Faro Ejercicio

Faro Ejercicio es una app de salud en la que cada persona tiene su propio portal. Este repositorio es el de su design system, **Faro DS-ds**.

> **Estado:** recién empezado. La base técnica ya funciona, pero el design system todavía está por definir.

## Qué es cada cosa

| Nombre | Qué es |
| --- | --- |
| **Faro Ejercicio** | La app de salud: el producto que usan las personas. |
| **Faro DS-ds** | El design system de Faro Ejercicio: la base común de diseño con la que se construye la app. |

## La app: Faro Ejercicio

Cada persona entra en su portal y puede:

- **Ver sus recetas y su medicación:** qué tiene que tomar.
- **Consultar sus análisis y chequeos:** los que se ha hecho en el año.
- **Ver sus citas:** por ejemplo, con el dentista.
- **Grabar sus consultas y tomar notas.**
- **Hablar con un agente de IA** sobre cómo se siente.
- **Ponerse objetivos de revisiones al año:** vista, dientes y medicina general.
- **Seguirlo todo** en un panel de datos y métricas.

## Para quién es

- **La app** es para cualquier persona que quiera tener su salud reunida en un solo sitio y llevar al día sus revisiones.
- **El design system** es para quienes diseñan y desarrollan Faro Ejercicio.

## Qué vamos a construir

El design system que necesita la app para cubrir estas áreas:

- [ ] Portal personal
- [ ] Recetas y medicación
- [ ] Análisis y chequeos
- [ ] Citas
- [ ] Grabación de consultas y notas
- [ ] Conversación con el agente de IA
- [ ] Objetivos de revisiones
- [ ] Panel de datos y métricas

## Tecnología

- **Base:** React con TypeScript y Vite.
- **Estilos:** Tailwind.
- **Iconos:** Tabler Icons.
- **Componentes:** creados desde cero, sin ninguna librería de componentes.

## Cómo verlo en tu ordenador

Necesitas tener instalado [Node.js](https://nodejs.org) 24 o posterior. Dentro de la carpeta del proyecto, instala lo necesario:

```bash
npm ci
```

Y arranca la app:

```bash
npm run dev
```

Después abre http://localhost:3000. Si ese puerto está ocupado, la app no arranca y muestra un aviso.

## Estado actual

**Ya está hecho**

- El proyecto arranca con React, TypeScript y Vite.
- Tailwind y Tabler Icons están instalados.
- Hay una página que enseña los valores que Tailwind trae por defecto. No son los de nuestro design system.

**Todavía falta**

- Decidir los colores, tamaños y demás valores propios de Faro DS-ds.
- Crear los componentes.

Este README se irá actualizando a medida que el proyecto avance.
