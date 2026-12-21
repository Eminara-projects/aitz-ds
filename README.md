# aitz-ds

**Aitz** (roca, en euskera) es el design system de **Gailur** (cima), una app personal para gestionar salidas y material de montaña.

> Estado: 🧗 en construcción. Las bases de marca están decididas; el sistema todavía se está afinando y aún no hay componentes publicados.

---

## Qué es Gailur

Gailur es una web para tener en un solo sitio todo lo que rodea a una salida al monte:

- **Material**: un inventario de lo que tengo y una lista de deseos con lo que me gustaría tener (o me convendría comprar).
- **Salidas**: un registro de las rutas hechas y de las que tengo pendientes.
- **Mochila**: una herramienta para preparar el material según el tipo de salida, para no dejarme nada en casa (ni cargar con lo que no hace falta).

Cada salida guarda su nombre, desnivel, distancia, dificultad, track, época ideal, con quién fui, tipo de actividad (senderismo, escalada, esquí de montaña), estado (hecha o pendiente) y notas.

Más adelante puede llegar una parte para preparar la caravana en viajes de varios días, con base en un camping y salidas desde ahí.

## Qué es aitz-ds

aitz-ds es la base visual y de interfaz sobre la que se construye Gailur: los cimientos (color, tipografía, espaciado, iconos) y los componentes que los usan. La idea es decidir primero el contenido y después darle forma con el diseño, para que el sistema responda a lo que la app necesita de verdad.

También es un proyecto para practicar diseño agéntico: diseñar y construir el sistema trabajando junto a agentes de IA.

## Para quién es

- **Ahora**: para mí, como diseñadora de producto y como usuaria de Gailur.
- **Más adelante**: es probable que Gailur se abra al público, empezando por mi pareja, con quien suelo ir al monte. El sistema se diseña pensando en que pueda crecer hacia ahí.

## Marca

**Voz**: cercana, nada técnica y con un poco de humor. Alguien que disfruta de la montaña y la naturaleza, buena gente, respetuosa y tranquila.

**Qué queremos transmitir**: naturaleza, alpinismo (con su punto técnico), aventura y disfrute.

**Qué evitamos**: la estética de influencer o superficial, el "femenino rosita" y el rollo "refugio".

**Territorio visual**: Pirineo sobre todo, y algo de Alpes. Granito, nieve, bosque y la caliza de Ordesa, con una sensación deportiva y técnica, cercana a la cartografía. La identidad vasca aparece como un guiño sutil, además del nombre.

**Referentes**: OAK, Salewa, La Sportiva, Scarpa y la línea Simond de Decathlon.

### Decisiones tomadas

| Elemento | Decisión |
| --- | --- |
| Icono | "Pico pirenaico": silueta asimétrica con hombro y dos caras, con la cima engrosada y redondeada para que la punta no se pierda en tamaños pequeños. Se puede usar solo, como favicon o icono de app. |
| Logotipo | Símbolo + texto, con versión para modo claro y oscuro según el sistema. |
| Tipografía de marca | [Syne](https://fonts.google.com/specimen/Syne), solo para el logotipo. |
| Tipografía de producto | [Inter](https://fonts.google.com/specimen/Inter) para la interfaz y [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) para datos (desniveles, distancias, coordenadas). |
| Paleta | Verde bosque, granito, nieve y liquen. El liquen se usa de forma puntual, como acento. |

Usos previstos de la marca: web, favicon y, posiblemente, tracks GPX.

## Qué vamos a construir

1. **Tokens**: color (claro y oscuro), tipografía, espaciado, radios, sombras y elevación.
2. **Iconografía**: el icono de Gailur y un set de iconos para actividades, material y estados.
3. **Componentes base**: botones, campos de formulario, etiquetas, tarjetas, listas, navegación.
4. **Componentes de dominio**: tarjeta de salida, ficha de material, checklist de mochila, datos de ruta (desnivel, distancia, dificultad) y visor de track.
5. **Documentación**: cómo usar cada pieza y por qué es así.

## Estado

| Área | Estado |
| --- | --- |
| Nombre y concepto | ✅ Decidido |
| Icono, tipografías y paleta | ✅ Decidido |
| Tokens | 🔜 Siguiente paso |
| Componentes | ⏳ Pendiente |
| Documentación | ⏳ Pendiente |
| App Gailur | ⏳ Pendiente |

El siguiente paso es afinar el design system: convertir las decisiones de marca en tokens y empezar con los primeros componentes.

---

Hecho con calma, entre salida y salida. ⛰️
