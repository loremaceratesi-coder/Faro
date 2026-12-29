# ADR-001 · Alcance y principios

## Estado

Propuesto el 29 de diciembre de 2026.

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

Un cambio cumple este ADR si pasa las cinco comprobaciones.

1. **Todo valor visual sale de un token.** Colores, espaciados, radios, tamaños de texto y tamaños de icono.
   - *Se comprueba:* en `src/components/` y `src/screens/` no hay colores de la paleta de Tailwind (`teal-700`), hex, `px` ni medidas a medida (`max-w-[85%]`), ni espaciados, radios o tamaños que no sean un token.
2. **Los componentes son propios y se usan, no se copian.** Se escriben con React y se estilan con Tailwind usando tokens. No se instalan ni se usan otras librerías de componentes (MUI, Chakra, etc.). Los iconos son solo de Tabler Icons.
   - *Se comprueba:* el cambio no añade ninguna librería de componentes (se revisa en `package.json`), todos los iconos que se importan salen de Tabler Icons (`@tabler/icons-react`), y en `src/screens/` no se rehace a mano nada que ya exista en `src/components/`, como un `<button>` o un `<input>`.
3. **Si falta un componente, se pregunta a Lorena.** Ni una persona ni un agente lo monta a mano en una pantalla por su cuenta.
   - *Se comprueba:* si una PR crea un componente o monta una pieza sin componente, su descripción dice qué decidió Lorena.
4. **Todo cumple WCAG 2.2 AA**, el nivel habitual de accesibilidad.
   - *Se comprueba:* la revisión automática no da fallos, el contraste es de al menos 4,5 en los textos (3 en los grandes), todo se puede usar solo con el teclado, y los avisos, ayudas y errores se leen con un lector de pantalla.
5. **Los nombres del código van en inglés, y el resto en español.** En inglés: componentes, props, variantes y tokens. En español: los textos de la app, la documentación y las PR.
   - *Se comprueba:* no hay nombres en español en las props, variantes, valores ni tokens, y no hay textos en inglés en la app.

## Consecuencias

**Lo que ganamos**

- Cambiar un color, un radio o un espaciado se hará en un solo sitio.
- Las pantallas se parecerán entre sí, las haga quien las haga.
- Cada PR se podrá revisar con las mismas cinco comprobaciones.

**Lo que cuesta**

- Antes de seguir con más pantallas hay que definir los tokens.
- Preguntar siempre que falte un componente hace que el trabajo espere a Lorena. Si llega a frenar demasiado, se revisará en otro ADR.
- Parte de la accesibilidad hay que probarla a mano: la revisión automática no lo detecta todo.

**Lo que hoy no cumple**

- **Principio 1:** los cuatro componentes y la pantalla de asistente (`src/screens/antes.tsx`). Todavía no hay ningún token.
- **Principio 3:** el mensaje y el estado vacío de la pantalla de asistente se montaron a mano, antes de existir esta norma.
- **Principio 4:** el aviso médico de la pantalla de asistente. El resto no se ha probado con un lector de pantalla real.
- **Principio 5:** `'asistente'` y `'persona'`, en la pantalla de asistente.

El punto de partida está guardado en la rama `antes`, para comparar cuando se apliquen las normas.

**Lo que viene después**

1. Definir los tokens, empezando por los colores.
2. Aplicarlos a los cuatro componentes.
3. Decidir con Lorena los componentes que faltan, empezando por los mensajes y el estado vacío.
4. Repetir la pantalla de asistente con las normas y compararla con la de la rama `antes`.
