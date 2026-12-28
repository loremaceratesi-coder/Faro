import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  IconMessageHeart,
  IconMessagePlus,
  IconSend,
} from '@tabler/icons-react'
import { Badge, Button, Card, Input } from '../components/index.ts'

type Message = { id: number; from: 'asistente' | 'persona'; text: string }

const exampleMessages: Message[] = [
  {
    id: 1,
    from: 'asistente',
    text: 'Hola, soy tu asistente de salud. ¿Cómo te sientes hoy?',
  },
  {
    id: 2,
    from: 'persona',
    text: 'Llevo dos días con dolor de cabeza por las tardes.',
  },
  {
    id: 3,
    from: 'asistente',
    text: 'Siento que estés así. ¿Has dormido como siempre estos días?',
  },
  { id: 4, from: 'persona', text: 'La verdad es que he dormido poco.' },
  {
    id: 5,
    from: 'asistente',
    text: 'Gracias por contármelo. Apúntalo para comentarlo en tu próxima consulta. Si el dolor empeora o no se te pasa, no esperes a la cita y pide atención médica.',
  },
]

// El asistente aún no está conectado: a todo contesta con este aviso.
const placeholderReply =
  'Esta es una respuesta de ejemplo. El asistente todavía no está conectado.'

const suggestions = [
  'He dormido mal',
  'Me duele la cabeza',
  'Quiero preparar una cita',
]

export default function Antes() {
  const [messages, setMessages] = useState(exampleMessages)
  const [draft, setDraft] = useState('')
  const historyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Al abrir la pantalla y con cada mensaje, baja hasta el último.
  useEffect(() => {
    const history = historyRef.current
    if (history) history.scrollTop = history.scrollHeight
  }, [messages])

  function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed) return
    setMessages((current) => [
      ...current,
      { id: current.length + 1, from: 'persona', text: trimmed },
      { id: current.length + 2, from: 'asistente', text: placeholderReply },
    ])
    setDraft('')
    inputRef.current?.focus()
  }

  function startNewConversation() {
    setMessages([])
    setDraft('')
    inputRef.current?.focus()
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    send(draft)
  }

  return (
    <main className="mx-auto flex h-full max-w-2xl flex-col text-neutral-900">
      <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold">Asistente</h1>
          <Badge size="sm" variant="info">
            Ejemplo
          </Badge>
        </div>
        <Button
          variant="secondary"
          size="sm"
          icon={IconMessagePlus}
          disabled={messages.length === 0}
          onClick={startNewConversation}
        >
          Nueva conversación
        </Button>
      </header>

      <div
        ref={historyRef}
        role="log"
        aria-label="Historial de mensajes"
        tabIndex={0}
        className="min-h-0 flex-1 overflow-y-auto px-4 py-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700"
      >
        {messages.length === 0 ? (
          <div className="flex min-h-full items-center justify-center">
            <Card
              variant="filled"
              title="¿Cómo te sientes hoy?"
              titleAs="h2"
              icon={IconMessageHeart}
            >
              <p>
                Todavía no hay mensajes. Escribe abajo lo que te preocupa o
                empieza con una de estas frases.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <Button
                    key={suggestion}
                    variant="secondary"
                    size="sm"
                    onClick={() => send(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        ) : (
          <ol className="space-y-4">
            {messages.map(({ id, from, text }) => (
              <li
                key={id}
                className={`flex flex-col ${from === 'persona' ? 'items-end' : 'items-start'}`}
              >
                <span className="mb-1 text-sm text-neutral-600">
                  {from === 'persona' ? 'Tú' : 'Asistente'}
                </span>
                <Card
                  variant={from === 'persona' ? 'filled' : 'outline'}
                  size="sm"
                  className="max-w-[85%] wrap-anywhere"
                >
                  {text}
                </Card>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="px-4 py-4">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <Input
            ref={inputRef}
            label="Tu mensaje"
            placeholder="¿Cómo te sientes?"
            autoComplete="off"
            className="min-w-0 flex-1"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button type="submit" icon={IconSend} disabled={!draft.trim()}>
            Enviar
          </Button>
        </form>
        <p className="mt-3 text-sm text-neutral-600">
          El asistente no sustituye a un profesional sanitario. Si es una
          urgencia, llama a emergencias.
        </p>
      </div>
    </main>
  )
}
