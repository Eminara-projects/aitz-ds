import { IconBackpack, IconMountain } from '@tabler/icons-react'
import preview from '../../.storybook/preview'
import { Button } from './Button'
import { Card } from './Card'

const meta = preview.meta({
  title: 'Componentes/Card',
  component: Card,
  args: {
    title: 'Monte Perdido',
    description: 'Pendiente · Senderismo',
    children: 'Subida desde la pradera de Ordesa, con noche en Góriz.',
  },
  argTypes: {
    icon: { control: false },
    footer: { control: false },
  },
})

export const Basica = meta.story({ name: 'Básica' })

export const Variantes = meta.story({
  render: () => (
    // El fondo gris deja ver la diferencia entre borde, sombra y color
    <div className="grid gap-6 bg-granite-50 p-6 sm:grid-cols-3">
      <Card variant="outlined" title="outlined" description="Separada con un borde">
        Monte Perdido
      </Card>
      <Card variant="elevated" title="elevated" description="Separada con una sombra">
        Monte Perdido
      </Card>
      <Card variant="filled" title="filled" description="Separada con color de fondo">
        Monte Perdido
      </Card>
    </div>
  ),
})

export const Espaciado = meta.story({
  render: () => (
    <div className="grid items-start gap-6 sm:grid-cols-3">
      <Card padding="sm" title="Pequeño" description="padding sm">Monte Perdido</Card>
      <Card padding="md" title="Mediano" description="padding md">Monte Perdido</Card>
      <Card padding="lg" title="Grande" description="padding lg">Monte Perdido</Card>
    </div>
  ),
})

export const Partes = meta.story({
  render: () => (
    <div className="grid gap-6 sm:grid-cols-2">
      <Card>Solo contenido</Card>
      <Card title="Con título" />
      <Card title="Con icono y descripción" description="Pendiente · Senderismo" icon={IconMountain} />
      <Card
        title="Con todo"
        // Los datos van en JetBrains Mono
        description={<span className="font-mono">12 cosas · 8,4 kg</span>}
        icon={IconBackpack}
        footer={
          <>
            <Button size="sm">Preparar</Button>
            <Button size="sm" variant="ghost">Ver lista</Button>
          </>
        }
      >
        La mochila para dos días en Ordesa.
      </Card>
    </div>
  ),
})
