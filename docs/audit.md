# Auditoría del design system

Foto de los cuatro componentes de `src/components/` a 22 de diciembre de 2026 (commit `525043a`). Los números de línea corresponden a ese commit. No incluye las historias de Storybook ni la página de muestra (`src/App.tsx`).

**En resumen**

- Hay 4 componentes: Badge, Button, Card e Input.
- No hay ningún hex ni ningún valor entre corchetes (tipo `p-[13px]`) dentro de los componentes.
- Solo un color se salta la paleta de la marca: `ring-black/5`, en Card.
- Lo que más se escribe a mano son los tamaños y grosores de los iconos.
- Los colores tienen tokens propios en `src/index.css`. Los espaciados y los radios son los que Tailwind trae de serie.

## 1. Inventario de componentes

El valor por defecto va en **negrita**.

| Componente | Variantes | Tamaños | Otras opciones |
| --- | --- | --- | --- |
| Badge | `variant`: **`neutral`**, `accent`, `success`, `warning`, `danger`, `info` | `size`: **`sm`**, `md` | `appearance`: **`soft`**, `solid` · `icon` |
| Button | `variant`: **`primary`**, `secondary`, `ghost`, `danger` | `size`: `sm`, **`md`**, `lg` | `icon` · `iconPosition`: **`left`**, `right` · solo icono (sin `children`) · `type`: **`button`** |
| Card | `variant`: **`outlined`**, `elevated`, `filled` | `padding`: `sm`, **`md`**, `lg` | `title` · `description` · `icon` · `footer` |
| Input | No tiene | `size`: `sm`, **`md`**, `lg` | `label` (obligatorio) · `hint` · `error` · `icon` |

Todos aceptan además `className` y los atributos normales de su etiqueta HTML (`span`, `button`, `div` e `input`), salvo los que se explican en la sección 4.

Estados con estilo propio:

| Componente | Estados |
| --- | --- |
| Badge | Ninguno |
| Button | Ratón encima, pulsado, foco con teclado, desactivado |
| Card | Ninguno |
| Input | Foco, error, desactivado |

## 2. Colores, espaciados y radios

Un paso de espaciado vale 0,25rem (4 px con el tamaño de letra normal del navegador): `p-4` son 16 px. Aquí se cuentan como espaciado los rellenos, márgenes, huecos, altos, anchos y posiciones que salen de esa escala.

### Badge

**Colores** (líneas 20-38)

| Variante | `soft` | `solid` |
| --- | --- | --- |
| `neutral` | `bg-granite-100` `text-granite-700` `ring-granite-300` | `bg-granite-600` `text-snow` |
| `accent` | `bg-lichen-100` `text-lichen-800` `ring-lichen-300` | `bg-lichen-500` `text-granite-950` |
| `success` | `bg-success-100` `text-success-800` `ring-success-300` | `bg-success-600` `text-snow` |
| `warning` | `bg-warning-100` `text-warning-800` `ring-warning-300` | `bg-warning-500` `text-granite-950` |
| `danger` | `bg-danger-100` `text-danger-800` `ring-danger-300` | `bg-danger-600` `text-snow` |
| `info` | `bg-info-100` `text-info-800` `ring-info-300` | `bg-info-600` `text-snow` |

**Espaciados** (líneas 41-42)

| Tamaño | Clases |
| --- | --- |
| `sm` | `gap-1` `px-2` `py-0.5` |
| `md` | `gap-1.5` `px-2.5` `py-1` |

**Radio**: `rounded-full` (línea 58).

### Button

**Colores** (líneas 29-33)

| Variante | Normal | Ratón encima | Pulsado |
| --- | --- | --- | --- |
| `primary` | `bg-forest-700` `text-snow` | `bg-forest-800` | `bg-forest-900` |
| `secondary` | `bg-snow` `text-granite-800` `border-granite-300` | `bg-granite-100` | `bg-granite-200` |
| `ghost` | `text-forest-700`, sin fondo | `bg-forest-100` | `bg-forest-200` |
| `danger` | `bg-danger-600` `text-snow` | `bg-danger-700` | `bg-danger-800` |

El borde de foco es `outline-forest-600` en todas las variantes, también en `danger` (línea 66).

**Espaciados** (líneas 37-39 y 43)

| Tamaño | Con texto | Solo icono |
| --- | --- | --- |
| `sm` | `h-8` `gap-1.5` `px-3` | `size-8` |
| `md` | `h-10` `gap-2` `px-4` | `size-10` |
| `lg` | `h-12` `gap-2` `px-6` | `size-12` |

**Radio**: `rounded-lg` (línea 66).

### Card

**Colores**

| Parte | Clases | Línea |
| --- | --- | --- |
| Variante `outlined` | `bg-snow` `border-granite-200` | 23 |
| Variante `elevated` | `bg-snow` `ring-black/5` | 24 |
| Variante `filled` | `bg-granite-100` | 25 |
| Texto general | `text-granite-800` | 47 |
| Título | `text-granite-900` | 53 |
| Icono | `text-forest-700` | 58 |
| Descripción | `text-granite-600` | 65 |

**Espaciados**

| Parte | Clases | Línea |
| --- | --- | --- |
| `padding="sm"` | `gap-3` `p-4` | 29 |
| `padding="md"` | `gap-4` `p-6` | 30 |
| `padding="lg"` | `gap-6` `p-8` | 31 |
| Título | `gap-2` | 53 |
| Icono | `mt-0.5` | 58 |
| Descripción | `mt-1` | 65 |
| Pie | `gap-2` `mt-auto` | 70 |

**Radio**: `rounded-xl` (línea 47).

### Input

**Colores**

| Parte | Clases | Línea |
| --- | --- | --- |
| Etiqueta | `text-granite-800` | 45 |
| Icono | `text-granite-500` | 54 |
| Campo | `bg-snow` `text-granite-900` | 62 |
| Texto de ejemplo (`placeholder`) | `text-granite-500` | 62 |
| Campo desactivado | `bg-granite-100` `text-granite-500` | 62 |
| Borde normal y con foco | `border-granite-500` `outline-forest-600` | 63 |
| Borde con error y con error y foco | `border-danger-600` `outline-danger-600` | 63 |
| Mensaje de ayuda | `text-granite-600` | 72 |
| Mensaje de error | `text-danger-600` | 72 |

**Espaciados por tamaño** (líneas 20-22)

| Tamaño | Sin icono | Con icono | Posición del icono |
| --- | --- | --- | --- |
| `sm` | `h-8` `px-2.5` | `h-8` `pr-2.5` `pl-8` | `left-2.5` |
| `md` | `h-10` `px-3` | `h-10` `pr-3` `pl-10` | `left-3` |
| `lg` | `h-12` `px-4` | `h-12` `pr-4` `pl-12` | `left-4` |

**Espaciados comunes**: `gap-1.5` entre etiqueta, campo y mensaje (línea 44), `gap-1` entre el icono de error y su texto (línea 72) y `mt-0.5` en el icono de error (línea 74).

**Radio**: `rounded-lg` (línea 62).

## 3. Valores escritos a mano

Aquí no se cuentan los colores de la marca (`bg-forest-700` y similares), porque su valor vive en `src/index.css`. Están todos en la sección 2.

### Hex

Ninguno.

### Colores de serie de Tailwind

| Archivo y línea | Valor | Dónde se ve |
| --- | --- | --- |
| `src/components/Card.tsx:24` | `ring-black/5` | Contorno negro muy suave de la variante `elevated` |

### Tamaños de icono, en px

Son números sueltos que se pasan a Tabler Icons.

| Archivo y línea | Valor | Dónde se ve |
| --- | --- | --- |
| `src/components/Badge.tsx:45` | `sm: 12, md: 16` | Icono según el tamaño |
| `src/components/Button.tsx:45` | `sm: 16, md: 18, lg: 20` | Icono según el tamaño |
| `src/components/Card.tsx:56` | `size={22}` | Icono del título, igual con cualquier `padding` |
| `src/components/Input.tsx:20` | `icon: 16` | Icono del campo `sm` |
| `src/components/Input.tsx:21` | `icon: 18` | Icono del campo `md` |
| `src/components/Input.tsx:22` | `icon: 20` | Icono del campo `lg` |
| `src/components/Input.tsx:74` | `size={16}` | Icono del mensaje de error |

La escala 16 / 18 / 20 está escrita dos veces, en Button y en Input.

### Grosor de línea de los iconos

| Archivo y línea | Valor |
| --- | --- |
| `src/components/Badge.tsx:62` | `stroke={2}` |
| `src/components/Button.tsx:60` | `stroke={2}` |
| `src/components/Card.tsx:57` | `stroke={1.75}` |
| `src/components/Input.tsx:53` | `stroke={1.75}` |

El icono de error de Input (`src/components/Input.tsx:74`) no indica grosor, así que usa el de Tabler, que es 2. Dentro de Input conviven, por tanto, dos grosores.

### Clases de Tailwind que equivalen a px fijos

Son clases normales de Tailwind, no valores inventados, pero su medida en px no pasa por ningún token.

| Archivo y línea | Clase | Medida |
| --- | --- | --- |
| `src/components/Badge.tsx:22-27` | `ring-1` | 1 px |
| `src/components/Button.tsx:31` | `border` | 1 px |
| `src/components/Button.tsx:66` | `outline-2` y `outline-offset-2` | 2 px y 2 px |
| `src/components/Card.tsx:23` | `border` | 1 px |
| `src/components/Card.tsx:24` | `ring-1` | 1 px |
| `src/components/Input.tsx:62` | `border`, `outline-2` y `-outline-offset-1` | 1 px, 2 px y -1 px |

## 4. Nombres que un agente no adivinaría

### Props

| Componente | Cómo es aquí | Lo que se probaría primero | Línea |
| --- | --- | --- | --- |
| Badge | `appearance="solid"` para el color vivo | `variant="solid"` | 14 |
| Badge | El tamaño por defecto es `sm`, y no hay `lg` | `md` por defecto, como en Button e Input | 6 y 51 |
| Button | `iconPosition="right"` | `rightIcon`, `endIcon` o `iconRight` | 17 |
| Button | Solo icono: se quita `children` y se añade `aria-label` | `size="icon"`, `iconOnly` o un `IconButton` | 19-25 |
| Card | `padding="sm"` | `size="sm"` | 19 |
| Card | `title`, `description` y `footer` son props | `<CardHeader>`, `<CardTitle>`, `<CardFooter>` | 9-15 |
| Input | `hint` | `helperText`, `description` o `help` | 11 |
| Input | `error` es el texto del mensaje | `error={true}` y el texto en otra prop | 13 |
| Input | `label` es obligatorio y solo admite texto | Un `<Label>` aparte | 9 |
| Badge, Button, Card, Input | `icon={IconPlus}`, el icono sin crear | `icon={<IconPlus />}` | 17, 16, 13 y 16 |

### Variantes

| Componente | Cómo es aquí | Lo que se probaría primero | Línea |
| --- | --- | --- | --- |
| Badge | `accent` es el color liquen | `primary` o `lichen` | 4 |
| Badge | `neutral` es la variante por defecto | `default`, `secondary` o `gray` | 4 |
| Badge | `soft` (suave, con borde) y `solid` (vivo, sin borde) | `subtle`, `outline` o `filled` | 5 |
| Button | `secondary` es el botón con borde | `outline` o `outlined` | 4 |
| Button | `danger` | `destructive` | 4 |
| Card | `outlined`, `elevated` y `filled` | `default`, `outline` o `shadow` | 4 |

Los nombres tampoco coinciden entre componentes para ideas parecidas: el relleno de color es `solid` en Badge y `filled` en Card, y lo que va en rojo es `danger` en Badge y Button, pero `error` en Input.

### Comportamientos que el nombre no cuenta

- **`title` en Card** es el título visible, no el texto que sale al pasar el ratón. En Badge, Button e Input sigue siendo el de HTML (`Card.tsx:8-9`).
- **`size` en Input** es `sm`, `md` o `lg`, no el ancho en letras de HTML (`Input.tsx:7` y `14`).
- **`icon` en Card** solo aparece si también hay `title` (`Card.tsx:52-61`).
- **`className` en Input** se aplica a la caja que envuelve todo, mientras que el resto de atributos (`style`, `onChange`, `disabled`…) van al campo (`Input.tsx:44` y `65`).
- **`error` en Input** sustituye a `hint`: nunca se ven los dos a la vez (`Input.tsx:75`).
- **`aria-invalid` en Input** no pone el campo en rojo por sí solo. Eso solo lo hace `error` (`Input.tsx:60` y `63`).
- **`type` en Button** es `button` por defecto. Para enviar un formulario hay que poner `type="submit"` (`Button.tsx:54`).
- **`className` se añade al final, pero no sustituye** a las clases del componente. Si las dos tocan lo mismo (por ejemplo, `p-2` en una Card), puede ganar la original (`Badge.tsx:58`, `Button.tsx:66`, `Card.tsx:47`).

### Colores de las variantes

Los nombres de la paleta tampoco se adivinan: `forest` (verde principal), `granite` (grises), `snow` (blanco) y `lichen` (acento). Además, no todos tienen todos los tonos, y una clase con un tono que no existe no da error: simplemente no pinta nada.

| Color | Tonos que existen |
| --- | --- |
| `forest`, `granite` | Del 50 al 950 |
| `snow` | Uno solo, sin número |
| `lichen`, `warning` | 100, 300, 500, 800 |
| `success`, `info` | 100, 300, 600, 800 |
| `danger` | 100, 300, 600, 700, 800 |

## 5. Prueba sin reglas

Revisión de la pantalla del asistente, `src/screens/antes.tsx` (commit `5fbc04d`), hecha sin reglas escritas sobre cómo usar los componentes. Se mira con el mismo criterio que la sección 3.

**En resumen**: ha salido mal poco. Hay una medida inventada, ningún componente copiado y ningún nombre de prop o variante equivocado. Lo demás son detalles: estilos repetidos a mano y una etiqueta con un color distinto del de tus ejemplos.

### Valores escritos a mano

| Archivo y línea | Valor | Qué pasa |
| --- | --- | --- |
| `src/screens/antes.tsx:153` | `max-w-[85%]` | Ancho máximo de los mensajes que escribes. Es la única medida inventada, fuera de la escala de Tailwind |
| `src/screens/antes.tsx:134` | `outline-2` y `-outline-offset-2` | Borde de foco de 2 px, metido 2 px hacia dentro. Son clases normales de Tailwind, pero sin token |
| `src/screens/antes.tsx:168` | `border-t` | Línea de 1 px encima del campo de escribir. También es una clase normal, sin token |

No hay ningún hex ni ningún color de serie de Tailwind: todos los colores son de la paleta de la marca.

### Componentes copiados en vez de usados

Ninguno. Los botones, el campo, las tarjetas y las etiquetas son Button, Input, Card y Badge importados de `src/components/`.

Sí hay estilos de los componentes vueltos a escribir en la pantalla:

| Archivo y línea | Qué se repite | Dónde está el original |
| --- | --- | --- |
| `src/screens/antes.tsx:134` | El borde de foco verde (`outline-2` `outline-forest-600`), aquí hacia dentro en vez de hacia fuera | `src/components/Button.tsx:66` |
| `src/screens/antes.tsx:38`, `42` y `46` | El texto gris pequeño (`text-sm text-granite-600`) de «Desnivel», «Distancia» y «Dificultad», escrito tres veces | `src/components/Card.tsx:65`, la descripción de Card |

En los dos casos falta una pieza que usar: no hay ningún componente para los datos de una ruta ni un estilo de foco compartido.

### Nombres distintos de los de los componentes

Ninguno. Todas las props y variantes de la pantalla existen con ese nombre, y la comprobación de tipos pasa sin errores.

Lo que no coincide es el uso de una variante:

| Archivo y línea | En la pantalla | En tus ejemplos |
| --- | --- | --- |
| `src/screens/antes.tsx:31` | «Pendiente» con `variant="warning"` (ocre) | «Pendiente» con `variant="neutral"` (gris), y `warning` para «Revisar» (`src/components/Badge.stories.tsx:17`, `20`, `55` y `57`) |
