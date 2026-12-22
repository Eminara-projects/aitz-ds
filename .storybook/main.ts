import { defineMain } from '@storybook/react-vite/node'

export default defineMain({
  framework: '@storybook/react-vite',
  // Dónde busca Storybook las páginas y las historias
  stories: ['../src/**/*.mdx', '../src/**/*.stories.tsx'],
  addons: [
    // Las páginas de documentación
    '@storybook/addon-docs',
    // Permite enseñar estados como «con el ratón encima» sin tener que provocarlos
    'storybook-addon-pseudo-states',
  ],
})
