# ADR-002 · Tokens primitivos

- **Autora**: Eminara
- **Fecha**: 28 de diciembre de 2026

## Estado

Se acepta al fusionar la PR que lo añade.

Sustituye en parte al [ADR-001](001-alcance.md): dónde viven los tokens y qué se toma de la paleta de Tailwind. Los cinco principios no cambian.

## Contexto

El ADR-001 decía que los tokens propios viven en `src/index.css` y que la paleta de colores de Tailwind no se adopta. Ahora queremos una lista completa de valores en un archivo que puedan leer tanto las personas como las herramientas, y para los colores que no son de la marca partimos de los de Tailwind.

## Decisión

- **Los tokens se definen en `tokens/tokens.json`**, en formato DTCG, un formato común para guardar tokens.
- **La primera capa se llama `primitive`**: valores en bruto, que dicen cómo es cada cosa y no para qué se usa.
- **De la paleta de Tailwind se adoptan solo cinco colores**: `mist`, `blue`, `red`, `orange` y `green`, del 50 al 950, copiados tal cual. El resto de la paleta sigue fuera.
- **Lo propio es la escala del verde de la marca**, `forest`, y la tipografía Inter en `sans`.

## Consecuencias

- Los componentes no cambian todavía: siguen usando `src/index.css`. Hasta que se conecten los dos archivos, `forest` e Inter están en ambos, y un cambio hay que hacerlo en los dos.
- La tipografía `mono` no coincide: en `tokens.json` es la de Tailwind y en `src/index.css` es JetBrains Mono, la elegida para los datos. Hay que decidir cuál queda antes de conectar los dos archivos.
- El principio 1 sigue igual: en los componentes y las pantallas no se escriben clases como `red-500`.
- `granite`, `snow`, `lichen` y los colores de estado siguen solo en `src/index.css`. Queda por decidir qué pasa con ellos.
