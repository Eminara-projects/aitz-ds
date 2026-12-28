# AGENTS.md

Manual de trabajo para cualquier agente (y persona) que toque este repositorio. Léelo antes de empezar cada tarea.

## Qué es

**aitz-ds** es mi design system. Es la base visual y de interfaz de **Gailur**, la app para gestionar en un solo sitio todo lo que rodea a una salida al monte: el material que tengo y el que me gustaría tener, las salidas hechas y pendientes, y la mochila que preparo para cada una.

Aquí viven los cimientos (color, tipografía, espaciado, iconos) y los componentes que los usan. El contexto de marca y las decisiones ya tomadas están en el [README](README.md).

## Tecnología

- **React con TypeScript**, montado con **Vite**.
- **Tailwind** para los estilos.
- **Tabler Icons** para los iconos.
- **Ninguna librería de componentes.** Los componentes los creamos desde cero, sobre los tokens del sistema. No añadas librerías como MUI, Chakra, shadcn/ui, Radix o similares.

## Cómo trabajamos

- **En español**: el código puede usar nombres en inglés, pero los mensajes de commit, las PR, la documentación y las explicaciones van en español.
- **Siempre en una rama con PR**: nada se sube directamente a `main`. Cada cambio va en su propia rama y llega a `main` a través de una pull request.
- **Explicando los cambios sin jerga**: en cada PR y en cada respuesta, cuenta qué ha cambiado y por qué con palabras sencillas, como se lo contarías a alguien que no programa.
- **Cada pantalla vive en `src/screens/`**: un archivo por pantalla, con su componente como `export default`. Aparece sola en el menú de `src/App.tsx`, y su dirección es el nombre del archivo (`src/screens/antes.tsx` se abre en `#/antes`).
- **package.json y package-lock.json van juntos**: si cambias `package.json`, actualiza `package-lock.json` en la misma PR.

## Decisiones

Las decisiones del design system viven en `docs/adr/`. Un ADR es una nota breve que deja escrita una decisión importante y sus motivos.

- **Se leen antes de proponer**: lee los ADR antes de proponer cualquier cambio que afecte al alcance o a los principios.
- **No se contradicen sin un ADR nuevo**: si un cambio va en contra de una decisión, primero hay que escribir el ADR que la sustituye.
- **Cada ADR nuevo se apunta aquí**: añade su fila a esta tabla en la misma PR.

| ADR | Qué decide |
| --- | --- |
| [ADR-001 · Alcance y principios](docs/adr/001-alcance.md) | Qué entra en aitz-ds y qué se queda en Gailur, qué es un token y los cinco principios |
| [ADR-002 · Tokens primitivos](docs/adr/002-tokens-primitivos.md) | Los tokens se definen en `tokens/tokens.json` y de la paleta de Tailwind se adoptan solo cinco colores. Sustituye en parte al ADR-001 |
