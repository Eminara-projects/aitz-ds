import { IconArrowRight, IconDots, IconPencil, IconPlus, IconTrash } from '@tabler/icons-react'
import preview from '../../.storybook/preview'
import { Button } from './Button'

const meta = preview.meta({
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Guardar salida' },
  argTypes: { icon: { control: false } },
})

export const Basico = meta.story({ name: 'Básico' })

export const Variantes = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="primary">Guardar salida</Button>
      <Button variant="secondary">Editar</Button>
      <Button variant="ghost">Cancelar</Button>
      <Button variant="danger">Borrar</Button>
    </div>
  ),
})

export const Tamanos = meta.story({
  name: 'Tamaños',
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="sm">Pequeño</Button>
      <Button size="md">Mediano</Button>
      <Button size="lg">Grande</Button>
    </div>
  ),
})

export const ConIcono = meta.story({
  name: 'Con icono',
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button icon={IconPlus}>Añadir material</Button>
      <Button variant="secondary" icon={IconArrowRight} iconPosition="right">
        Ver salida
      </Button>
      <Button variant="danger" icon={IconTrash}>
        Borrar
      </Button>
    </div>
  ),
})

export const SoloIcono = meta.story({
  name: 'Solo icono',
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="primary" icon={IconPlus} aria-label="Añadir material" />
        <Button variant="secondary" icon={IconPencil} aria-label="Editar" />
        <Button variant="ghost" icon={IconDots} aria-label="Más opciones" />
        <Button variant="danger" icon={IconTrash} aria-label="Borrar" />
        <Button icon={IconPlus} aria-label="Añadir material" disabled />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button size="sm" icon={IconPlus} aria-label="Añadir material (pequeño)" />
        <Button size="md" icon={IconPlus} aria-label="Añadir material (mediano)" />
        <Button size="lg" icon={IconPlus} aria-label="Añadir material (grande)" />
      </div>
    </div>
  ),
})

const variants = ['primary', 'secondary', 'ghost', 'danger'] as const

export const Estados = meta.story({
  // Fuerza cada estado solo en los botones que llevan ese id
  parameters: {
    pseudo: {
      hover: variants.map((variant) => `#hover-${variant}`),
      active: variants.map((variant) => `#active-${variant}`),
      focusVisible: variants.map((variant) => `#focus-${variant}`),
    },
  },
  render: () => (
    <table className="border-separate border-spacing-4 text-left text-sm text-granite-600">
      <thead>
        <tr>
          <th className="font-medium">Variante</th>
          <th className="font-medium">Normal</th>
          <th className="font-medium">Ratón encima</th>
          <th className="font-medium">Pulsado</th>
          <th className="font-medium">Foco</th>
          <th className="font-medium">Desactivado</th>
        </tr>
      </thead>
      <tbody>
        {variants.map((variant) => (
          <tr key={variant}>
            <th className="font-normal">{variant}</th>
            <td><Button variant={variant}>Guardar</Button></td>
            <td><Button variant={variant} id={`hover-${variant}`}>Guardar</Button></td>
            <td><Button variant={variant} id={`active-${variant}`}>Guardar</Button></td>
            <td><Button variant={variant} id={`focus-${variant}`}>Guardar</Button></td>
            <td><Button variant={variant} disabled>Guardar</Button></td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
})
