# Faro Ejercicio

Faro Ejercicio es una app de salud en la que cada persona tiene su propio portal. Este repositorio es el de su design system, **Faro DS-ds**.

> **Estado:** recién empezado. Ya hay cuatro componentes, pero los colores y demás valores propios todavía están por definir.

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
- **Catálogo de componentes:** Storybook.

## Cómo verlo en tu ordenador

Necesitas tener instalado [Node.js](https://nodejs.org) 24 o posterior. Dentro de la carpeta del proyecto, instala lo necesario:

```bash
npm ci
```

Y arranca la app:

```bash
npm run dev
```

Después abre http://localhost:3000/Faro/.

Para ver los componentes, arranca Storybook:

```bash
npm run storybook
```

Y abre http://localhost:6006.

Deja la terminal abierta mientras los uses. Si el puerto de alguno está ocupado, no arranca y muestra un aviso.

### Todo en un solo comando

Con el proyecto ya descargado en la carpeta `Faro` de tu usuario, estos comandos traen la última versión de `main`, instalan lo necesario y arrancan.

La app:

```bash
cd ~/Faro && git switch main && git pull && npm ci && npm run dev
```

Storybook:

```bash
cd ~/Faro && git switch main && git pull && npm ci && npm run storybook
```

Para tener los dos a la vez, arranca uno con su comando y, cuando ya funcione, abre el otro en otra terminal con `cd ~/Faro && npm run dev` o `cd ~/Faro && npm run storybook`.

**Atajos en Mac.** Pega esto una sola vez y abre una terminal nueva. Desde entonces basta con escribir `faro` o `faro-storybook`:

```bash
cat >> ~/.zshrc <<'EOF'

alias faro='cd ~/Faro && git switch main && git pull && npm ci && npm run dev'
alias faro-storybook='cd ~/Faro && git switch main && git pull && npm ci && npm run storybook'
EOF
```

## Estado actual

**Ya está hecho**

- El proyecto arranca con React, TypeScript y Vite.
- Tailwind y Tabler Icons están instalados.
- Hay una página que enseña los valores que Tailwind trae por defecto. No son los de nuestro design system.
- Están creados los primeros componentes, con su historia en Storybook. Su estado está en [docs/componentes.md](docs/componentes.md).

**Todavía falta**

- Decidir los colores, tamaños y demás valores propios de Faro DS-ds.
- Aplicar esos valores a los componentes y crear los que faltan.

Este README se irá actualizando a medida que el proyecto avance.
