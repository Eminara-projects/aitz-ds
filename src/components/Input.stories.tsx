import { IconMapPin, IconSearch } from '@tabler/icons-react'
import preview from '../../.storybook/preview'
import { Input } from './Input'

const meta = preview.meta({
  title: 'Componentes/Input',
  component: Input,
  args: { label: 'Nombre de la salida', placeholder: 'Monte Perdido' },
  argTypes: { icon: { control: false } },
})

export const Basico = meta.story({ name: 'Básico' })

export const Tamanos = meta.story({
  name: 'Tamaños',
  render: () => (
    <div className="flex max-w-sm flex-col gap-6">
      <Input size="sm" label="Pequeño" placeholder="Monte Perdido" />
      <Input size="md" label="Mediano" placeholder="Monte Perdido" />
      <Input size="lg" label="Grande" placeholder="Monte Perdido" />
    </div>
  ),
})

export const ConIcono = meta.story({
  name: 'Con icono',
  render: () => (
    <div className="flex max-w-sm flex-col gap-6">
      <Input size="sm" icon={IconSearch} label="Pequeño" placeholder="Buscar material" />
      <Input size="md" icon={IconSearch} label="Mediano" placeholder="Buscar material" />
      <Input size="lg" icon={IconSearch} label="Grande" placeholder="Buscar material" />
    </div>
  ),
})

export const Estados = meta.story({
  // Fuerza el foco solo en los campos que llevan ese id
  parameters: { pseudo: { focus: ['#foco', '#foco-error'] } },
  render: () => (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <Input label="Vacío" placeholder="Monte Perdido" />
      <Input label="Relleno" defaultValue="Monte Perdido" />
      <Input label="Con ayuda" hint="Como quieras recordarla." placeholder="Monte Perdido" />
      <Input label="Foco" id="foco" placeholder="Monte Perdido" />
      <Input label="Error" error="Ponle un nombre a la salida." />
      <Input label="Error con foco" id="foco-error" error="Ponle un nombre a la salida." />
      <Input label="Desactivado" disabled defaultValue="Monte Perdido" />
      <Input label="Desactivado con icono" disabled icon={IconMapPin} placeholder="Ordesa" />
    </div>
  ),
})
