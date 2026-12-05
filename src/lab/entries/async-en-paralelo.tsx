import { useState, type CSSProperties } from 'react'
import { RotateCcw } from 'lucide-react'
import type { LabMeta } from '../../lib/lab'

export const meta: LabMeta = {
  title: 'Una por una o todas a la vez: async y Task.WhenAll',
  description: 'Tres llamadas ficticias que no dependen entre sí, en una línea de tiempo: esperadas una por una tardan la suma; lanzadas juntas con Task.WhenAll, lo que tarda la más lenta.',
  technology: 'React',
  category: 'C# y .NET',
  tags: ['c#', 'async', 'await', 'task.whenall', 'concurrencia', 'línea de tiempo'],
  createdAt: '2026-12-05',
  usage:
    'Cambia entre las dos formas y mira la línea de tiempo: cada barra es una llamada, empieza donde empieza su espera y dura lo que tarda. «Repetir» vuelve a correrla. Los tiempos son los de la guía de async y await: 600, 900 y 400 ms.',
  notes: [
    'Las barras se llenan con transform: scaleX, con la duración real de cada llamada.',
    'Con prefers-reduced-motion las barras aparecen llenas, sin animación: la línea de tiempo dice lo mismo.',
    'El total se escribe como texto debajo, para no depender de la animación.',
  ],
  related: ['manual/csharp/async-await', 'manual/dotnet/api-minima', 'lab/linq-paso-a-paso'],
}

const LLAMADAS = [
  { nombre: 'ClimaAsync', ms: 600 },
  { nombre: 'PreciosAsync', ms: 900 },
  { nombre: 'NoticiasAsync', ms: 400 },
]
const ESCALA = LLAMADAS.reduce((s, l) => s + l.ms, 0) // el eje cubre la suma, para comparar las dos formas

type Modo = 'una-por-una' | 'todas'

const CODIGO: Record<Modo, string> = {
  'una-por-una': 'var clima = await ClimaAsync();\nvar precios = await PreciosAsync();\nvar noticias = await NoticiasAsync();',
  todas: 'var tClima = ClimaAsync();\nvar tPrecios = PreciosAsync();\nvar tNoticias = NoticiasAsync();\nawait Task.WhenAll(tClima, tPrecios, tNoticias);',
}

const css = `
@keyframes ap-llenar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.ap-relleno { transform-origin: left; animation: ap-llenar var(--dur) linear both; animation-delay: var(--ini); }
@media (prefers-reduced-motion: reduce) { .ap-relleno { animation: none; } }
`

export default function AsyncEnParalelo() {
  const [modo, setModo] = useState<Modo>('una-por-una')
  const [vez, setVez] = useState(0)

  // Una por una, cada llamada empieza cuando terminan las anteriores; todas a la vez, en cero
  const barras = LLAMADAS.map((l, i) => ({
    ...l,
    ini: modo === 'una-por-una' ? LLAMADAS.slice(0, i).reduce((s, x) => s + x.ms, 0) : 0,
  }))
  const total = Math.max(...barras.map((b) => b.ini + b.ms))

  return (
    <div className="w-72 max-w-full text-xs">
      <style>{css}</style>
      <div role="group" aria-label="Forma de esperar" className="mb-2 inline-flex rounded-lg bg-surface/60 p-0.5">
        {(['una-por-una', 'todas'] as const).map((m) => (
          <button
            key={m}
            aria-pressed={modo === m}
            onClick={() => {
              setModo(m)
              setVez((n) => n + 1)
            }}
            className={`min-h-8 rounded-md px-2.5 ${modo === m ? 'bg-surface text-ink shadow-sm' : 'text-ink-soft'}`}
          >
            {m === 'una-por-una' ? 'Una por una' : 'Task.WhenAll'}
          </button>
        ))}
      </div>
      <pre className="overflow-x-auto rounded-lg bg-surface/60 p-2 font-mono text-[10px] leading-snug">{CODIGO[modo]}</pre>

      <ul key={vez} className="mt-3 space-y-2" aria-label="Línea de tiempo">
        {barras.map((b) => (
          <li key={b.nombre}>
            <span className="font-mono text-[10px]">{b.nombre}</span>
            <span className="sr-only">: empieza a los {b.ini} ms y tarda {b.ms} ms</span>
            <div aria-hidden className="relative mt-0.5 h-3 rounded-sm bg-surface/50">
              <div
                className="absolute inset-y-0 overflow-hidden rounded-sm bg-surface"
                style={{ left: `${(b.ini / ESCALA) * 100}%`, width: `${(b.ms / ESCALA) * 100}%` }}
              >
                <div className="ap-relleno h-full bg-sage-deep" style={{ '--dur': `${b.ms}ms`, '--ini': `${b.ini}ms` } as CSSProperties} />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-2">
        Total: <strong className="tabular-nums">{total} ms</strong>
        {modo === 'todas' ? ', lo que tarda la más lenta.' : ', la suma de las tres.'}
      </p>

      <button onClick={() => setVez((n) => n + 1)} className="mt-1 inline-flex min-h-8 items-center gap-1.5 text-ink-soft hover:text-sage-deep">
        <RotateCcw size={12} aria-hidden /> Repetir
      </button>
    </div>
  )
}
