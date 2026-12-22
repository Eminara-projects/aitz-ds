import { IconMountain, IconPlus, IconSend } from '@tabler/icons-react'
import { useEffect, useRef, useState, type ReactNode, type SubmitEvent } from 'react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Input } from '../components/Input'

type Message = { id: number; author: 'user' | 'assistant'; content: ReactNode }

// Conversación de ejemplo: la pantalla todavía no está conectada a ningún asistente.
const exampleMessages: Message[] = [
  {
    id: 1,
    author: 'user',
    content: 'El sábado quiero hacer algo tranquilo cerca de Jaca. ¿Qué tengo pendiente?',
  },
  {
    id: 2,
    author: 'assistant',
    content: (
      <>
        <p>Tienes una que encaja muy bien: se hace en una mañana y te deja tiempo para comer con calma.</p>
        <Card
          padding="sm"
          title="Peña Oroel"
          description="Desde el parador de Oroel"
          icon={IconMountain}
          className="mt-3"
          footer={
            <>
              <Badge variant="warning">Pendiente</Badge>
              <Badge>Senderismo</Badge>
            </>
          }
        >
          <dl className="flex flex-wrap gap-x-8 gap-y-3">
            <div>
              <dt className="text-sm text-granite-600">Desnivel</dt>
              <dd className="font-mono">560 m</dd>
            </div>
            <div>
              <dt className="text-sm text-granite-600">Distancia</dt>
              <dd className="font-mono">9 km</dd>
            </div>
            <div>
              <dt className="text-sm text-granite-600">Dificultad</dt>
              <dd>Fácil</dd>
            </div>
          </dl>
        </Card>
      </>
    ),
  },
  { id: 3, author: 'user', content: 'Me gusta. ¿Qué meto en la mochila?' },
  {
    id: 4,
    author: 'assistant',
    content: (
      <>
        <p>Con la mochila pequeña vas de sobra. De tu material, yo cogería:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Chaqueta impermeable y una capa de abrigo</li>
          <li>Guantes y gorro, que arriba suele soplar</li>
          <li>Bastones</li>
          <li>Frontal, por si la sobremesa se alarga</li>
          <li>Agua y algo de comer</li>
        </ul>
        <p className="mt-2">Mira el tiempo el viernes. Si hay hielo en la umbría, añade los microcrampones.</p>
      </>
    ),
  },
]

const suggestions = [
  '¿Qué salidas tengo pendientes?',
  'Prepárame la mochila para el sábado',
  '¿Qué material me falta para el invierno?',
]

const demoReply = 'Aún no sé responder de verdad: esta pantalla es una maqueta. Pero tu mensaje se lee estupendamente.'

export default function AssistantScreen() {
  const [messages, setMessages] = useState(exampleMessages)
  const [draft, setDraft] = useState('')
  const historyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const isEmpty = messages.length === 0

  // Con cada mensaje nuevo, el historial baja hasta el final
  useEffect(() => {
    historyRef.current?.scrollTo({ top: historyRef.current.scrollHeight })
  }, [messages])

  function send(text: string) {
    const content = text.trim()
    if (!content) return
    setMessages((previous) => [
      ...previous,
      { id: previous.length + 1, author: 'user', content },
      { id: previous.length + 2, author: 'assistant', content: demoReply },
    ])
    setDraft('')
    inputRef.current?.focus()
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    send(draft)
  }

  function startOver() {
    setMessages([])
    setDraft('')
    inputRef.current?.focus()
  }

  return (
    <div className="flex h-full flex-col">
      <div className="mx-auto flex min-h-16 w-full max-w-2xl shrink-0 items-center justify-between gap-4 px-4 py-3">
        <h1 className="text-xl font-semibold">Asistente</h1>
        {!isEmpty && (
          <Button variant="secondary" size="sm" icon={IconPlus} onClick={startOver}>
            Nueva conversación
          </Button>
        )}
      </div>

      {/* tabIndex permite recorrer el historial con las flechas del teclado */}
      <div
        ref={historyRef}
        role="log"
        aria-label="Conversación"
        tabIndex={0}
        className="min-h-0 flex-1 overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-forest-600"
      >
        {isEmpty ? (
          <div className="mx-auto flex min-h-full max-w-2xl flex-col justify-center px-4 py-8">
            <h2 className="text-2xl font-semibold text-balance">¿Qué monte toca?</h2>
            <p className="mt-2 max-w-md text-granite-600">
              Pregúntame por tus salidas, tu material o la mochila. Subir, eso sí, te toca a ti.
            </p>
            <div className="mt-6 flex flex-col items-start gap-2">
              {suggestions.map((suggestion) => (
                <Button key={suggestion} variant="secondary" onClick={() => send(suggestion)}>
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <ol className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-4">
            {messages.map(({ id, author, content }) => (
              <li key={id} className={author === 'user' ? 'max-w-[85%] self-end' : 'text-granite-800'}>
                <span className="sr-only">{author === 'user' ? 'Tú:' : 'Asistente:'}</span>
                {author === 'user' ? (
                  <Card variant="filled" padding="sm" className="wrap-anywhere">
                    {content}
                  </Card>
                ) : (
                  content
                )}
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="shrink-0 border-t border-granite-200">
        <form onSubmit={handleSubmit} className="mx-auto flex max-w-2xl items-end gap-2 px-4 pt-3 pb-4">
          <Input
            ref={inputRef}
            size="lg"
            label="Tu mensaje"
            placeholder="Pregunta lo que quieras"
            autoComplete="off"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="min-w-0 flex-1"
          />
          <Button type="submit" size="lg" icon={IconSend} aria-label="Enviar" disabled={!draft.trim()} />
        </form>
      </div>
    </div>
  )
}
