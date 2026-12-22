import { IconAlertTriangle, IconCheck, IconClock, IconInfoCircle, IconX } from '@tabler/icons-react'
import preview from '../../.storybook/preview'
import { Badge } from './Badge'

const meta = preview.meta({
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Pendiente' },
  argTypes: { icon: { control: false } },
})

export const Basico = meta.story({ name: 'Básico' })

export const Variantes = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Badge variant="neutral">Pendiente</Badge>
      <Badge variant="success">Hecha</Badge>
      <Badge variant="warning">Revisar</Badge>
      <Badge variant="danger">Caducado</Badge>
      <Badge variant="info">Nuevo</Badge>
    </div>
  ),
})

export const Tamanos = meta.story({
  name: 'Tamaños',
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Badge size="sm">Pequeño</Badge>
      <Badge size="md">Mediano</Badge>
    </div>
  ),
})

export const ConIcono = meta.story({
  name: 'Con icono',
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Badge size="md" variant="neutral" icon={IconClock}>Pendiente</Badge>
      <Badge size="md" variant="success" icon={IconCheck}>Hecha</Badge>
      <Badge size="md" variant="warning" icon={IconAlertTriangle}>Revisar</Badge>
      <Badge size="md" variant="danger" icon={IconX}>Caducado</Badge>
      <Badge size="md" variant="info" icon={IconInfoCircle}>Nuevo</Badge>
    </div>
  ),
})
