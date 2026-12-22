import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/react-vite'
import pseudoStates from 'storybook-addon-pseudo-states'
// Los mismos estilos que usa la app, para que los componentes se vean igual
import '../src/index.css'

export default definePreview({
  addons: [addonDocs(), pseudoStates()],
  // Crea una página «Docs» para cada componente, con sus props y todas sus historias
  tags: ['autodocs'],
})
