# ADR-001 · Alcance y principios

Un ADR es una nota breve que deja escrita una decisión importante y sus motivos.

- **Autora**: Eminara
- **Fecha**: 22 de diciembre de 2026

## Estado

Aceptado.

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

2. **Si falta algo, primero se añade al sistema y después se usa.**
   *Se comprueba así:* las pantallas usan los componentes de `src/components/`, sin copiarlos ni volver a escribir sus estilos. No hay excepciones, tampoco explicándolas en la PR.

3. **Una misma idea se llama igual en todos los componentes.**
   *Se comprueba así:* antes de añadir una prop o una variante se busca en los demás componentes, y si la idea ya existe, se usa el mismo nombre.

4. **Todo cumple el nivel AA de accesibilidad (WCAG).**
   *Se comprueba así:* el texto tiene un contraste de al menos 4,5:1 con su fondo (3:1 si es grande), todo lo que se puede pulsar o rellenar se maneja solo con el teclado y siempre se ve dónde está el foco. Estas son las comprobaciones mínimas; el nivel AA pide más.

5. **Un componente no está terminado hasta que está documentado.**
   *Se comprueba así:* tiene su historia en Storybook, junto al componente, y su fila en [`docs/componentes.md`](../componentes.md).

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
| 2 | Crear un estilo de foco compartido y una pieza para los datos de ruta | Pantalla del asistente |
| 3 | Elegir un solo nombre para el relleno (`solid` o `filled`) y para lo que va en rojo (`danger` o `error`) | Badge, Button, Card e Input |
| 4 | Medir el contraste y probar el teclado, porque la auditoría no lo miró | Los cuatro componentes |

Si una decisión de este documento cambia, se escribe un ADR nuevo que lo sustituya y aquí solo se actualiza el estado.
