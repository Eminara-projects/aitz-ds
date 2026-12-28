# ADR-001 · Alcance y principios

Un ADR es una nota breve que deja escrita una decisión importante y sus motivos.

- **Autora**: Eminara
- **Fecha**: 22 de diciembre de 2026

## Estado

Aceptado.

Revisado el 23 de diciembre de 2026: se han reescrito los principios 2, 3 y 4 para que se puedan comprobar, y se ha añadido la tabla que dice cómo.

Sustituido en parte el 28 de diciembre de 2026 por el [ADR-002](002-tokens-primitivos.md): dónde viven los tokens y qué se toma de la paleta de Tailwind.

## Contexto

**aitz-ds** es el design system de **Gailur**, una app personal para gestionar salidas y material de montaña. Está hecho con React, componentes propios, Tailwind para los estilos y Tabler Icons para los iconos.

Ya existen cuatro componentes (Badge, Button, Card e Input) y una primera pantalla, la del asistente. Se hicieron sin reglas escritas. La [auditoría](../audit.md) muestra una base buena, con los colores de la marca en un solo sitio y ningún componente copiado, pero también cosas que se irán separando si nadie decide:

- El tamaño y el grosor de los iconos se escriben a mano en cada componente, y un color de Card (`ring-black/5`) no es de la marca.
- Una misma idea tiene nombres distintos: el relleno de color es `solid` en Badge y `filled` en Card, y lo que va en rojo es `danger` en Badge y Button, pero `error` en Input.
- La pantalla del asistente inventó una medida (`max-w-[85%]`) y volvió a escribir el estilo de foco, porque no había una pieza que usar.

## Decisión

### Alcance

| Entra en aitz-ds | Se queda en Gailur |
| --- | --- |
| Cimientos: color, tipografía, espaciado, radios, sombras e iconos | Las pantallas completas |
| Componentes básicos: botones, campos, etiquetas, tarjetas… | Los datos: guardarlos, cargarlos y calcularlos |
| Componentes de montaña: tarjeta de salida, ficha de material, checklist de mochila, datos de ruta… | Las reglas de la app, como qué material toca en cada tipo de salida |

Los componentes de montaña reciben los datos ya preparados y solo se ocupan de mostrarlos. Las pantallas de `src/screens/` sirven para probar el sistema y no forman parte de él.

No se usan librerías de componentes.

### Qué es un token

Un token es un valor con nombre que se decide una vez y se usa en todas partes. En aitz-ds hay dos clases:

1. **Los propios**, en `src/index.css`: los colores y las tipografías de la marca.
2. **Los que adoptamos de Tailwind** con este ADR: sus escalas de espaciado, tamaños de texto, radios, bordes y sombras (`p-4`, `rounded-lg`, `border`…).

La paleta de colores de Tailwind **no** se adopta. Tampoco valen los valores inventados entre corchetes ni los números sueltos en los iconos.

### Principios

Cada principio se comprueba con una pregunta de sí o no. Si la respuesta es no, el cambio no está listo.

1. **Todo valor visual sale de un token.**
   *Se comprueba así:* en los componentes y las pantallas no hay ningún hex, ninguna medida entre corchetes (`p-[13px]`), ningún color de serie de Tailwind (`black`, `red-500`…) ni ningún tamaño o grosor de icono escrito como número.

2. **Las pantallas se montan solo con piezas del sistema.**
   *Se comprueba así:* en `src/screens/` no hay ningún `<button>`, `<input>`, `<select>` ni `<textarea>` escrito a mano: salen de `src/components/`. Las clases de una pantalla solo colocan (posición, ancho, márgenes, huecos) o dan estilo al texto; no ponen fondos, bordes, radios, sombras ni estilos de foco. Y ningún grupo de clases de texto se repite tres veces o más en la misma pantalla: si pasa, falta un componente. Lo que falte se añade antes al sistema. No hay excepciones, tampoco explicándolas en la PR.

3. **Los nombres compartidos salen de una lista única.**
   *Se comprueba así:* ningún componente usa un nombre de la columna «No se usa» para esa idea, y toda prop o variante propia que aparezca en dos componentes o más está en la lista. Si hace falta un nombre nuevo, se añade su fila en la misma PR.

   | Idea | Se llama | No se usa |
   | --- | --- | --- |
   | Estilo del componente | `variant` | `kind`, `color` |
   | Tamaño | `size`, con los valores `sm`, `md` y `lg` que hagan falta | `small`, `medium`, `large` |
   | Icono de Tabler | `icon` | `leftIcon`, `startIcon` |
   | Variante roja, para avisar de un peligro o un problema | `danger` | `error`, `destructive` |
   | Mensaje de error de un campo | `error` | `errorMessage` |
   | Relleno de color | `solid` | `filled` |

4. **Todo se lee bien y se maneja con el teclado, según el nivel AA de accesibilidad (WCAG).**
   *Se comprueba así:* el texto tiene un contraste de al menos 4,5:1 con su fondo (3:1 si es grande), y el borde de los campos y la marca de foco, de al menos 3:1. Con la tecla Tab se llega a todo lo que se puede pulsar o rellenar, y siempre se ve dónde está el foco. Lo desactivado queda fuera, como en la propia norma. El nivel AA pide más cosas; estas cuatro son las que exigimos y revisamos siempre.

5. **Un componente no está terminado hasta que está documentado.**
   *Se comprueba así:* tiene su historia en Storybook, junto al componente, y su fila en [`docs/componentes.md`](../componentes.md).

### Cómo se comprueba cada principio

| Principio | Cómo | Qué se mira |
| --- | --- | --- |
| 1. Todo valor visual sale de un token | Revisando el código | Buscar en `src/components/` y `src/screens/` hex, medidas entre corchetes, colores de serie de Tailwind y números en los iconos. No debe salir nada |
| 2. Las pantallas se montan solo con piezas del sistema | Revisando el código | Buscar en `src/screens/` controles escritos a mano, clases de fondo, borde, radio, sombra o foco, y grupos de clases de texto repetidos |
| 3. Los nombres compartidos salen de una lista única | Revisando el código | Comparar las props y variantes de cada componente con la lista del principio 3 |
| 4. Todo se lee bien y se maneja con el teclado | Mirándolo en Storybook | En las historias de cada componente, medir el contraste con las herramientas del navegador y recorrerlas con la tecla Tab. Las pantallas se miran igual, abiertas en la app |
| 5. Un componente no está terminado hasta que está documentado | Mirándolo en Storybook | El componente aparece en el menú con sus historias y tiene su ✅ en la página de estado, que lee `docs/componentes.md` |

## Consecuencias

**Lo que ganamos**

- Cambiar un color o un tamaño se hace en un solo sitio.
- Cualquier persona o agente puede revisar un cambio con los mismos cinco criterios, sin depender del gusto de cada cual.
- Los nombres se pueden adivinar, y aprender un componente ayuda a usar los demás.

**Lo que nos cuesta**

- Hacer una pantalla puede ir más lento: si falta una pieza, hay que crearla antes en el sistema.
- Dependemos de las escalas de Tailwind. Si algún día las cambia, tendremos que decidir si las seguimos.
- Por ahora los principios se revisan a mano. `npm run lint` todavía no los comprueba.

**Lo que hoy no cumple y hay que corregir**

Este ADR no cambia ningún componente. Queda pendiente, en otras PR:

| Principio | Qué falta | Dónde |
| --- | --- | --- |
| 1 | Crear tokens para el tamaño y el grosor de los iconos | Badge, Button, Card e Input |
| 1 | Cambiar `ring-black/5` por un color de la marca | Card |
| 1 | Quitar la medida inventada `max-w-[85%]` | Pantalla del asistente |
| 2 | Llevar al sistema el estilo de foco del historial y la línea que separa el campo de escribir | Pantalla del asistente |
| 2 | Crear una pieza para los datos de ruta, que repite tres veces el mismo estilo de texto | Pantalla del asistente |
| 3 | Cambiar `filled` por `solid` | Card |
| 4 | Medir el contraste y probar el teclado. Los cuatro componentes ya se han probado en Storybook y cumplen | Pantalla del asistente |

Si una decisión de este documento cambia, se escribe un ADR nuevo que lo sustituya y aquí solo se actualiza el estado. Sí se puede editar este para aclarar cómo se comprueba un principio o para añadir nombres a la lista del principio 3.
