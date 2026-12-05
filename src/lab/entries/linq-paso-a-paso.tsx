import { useMemo, useState } from 'react'
import { RotateCcw, StepForward } from 'lucide-react'
import type { LabMeta } from '../../lib/lab'

export const meta: LabMeta = {
  title: 'LINQ paso a paso: la ejecución diferida',
  description: 'Una consulta Where, Select y Take sobre ocho pedidos ficticios, recorrida elemento por elemento: qué evalúa cada operador, en qué orden, y cuántos pedidos ni se miran.',
  technology: 'React',
  category: 'C# y .NET',
  tags: ['c#', 'linq', 'ejecución diferida', 'take', 'tolist', 'iteradores'],
  createdAt: '2026-12-05',
  usage:
    'Con «Diferida», cada pedido pasa por Where, Select y Take antes de que entre el siguiente, y en cuanto Take tiene dos, la consulta se detiene: los pedidos del final no se evalúan nunca. Con «ToList() antes de Take», Where recorre los ocho para armar la lista, y solo después Select y Take toman los dos primeros.',
  notes: [
    'El motor de la demo son generadores de JavaScript (function*), que se comportan como un IEnumerable de C#: cada valor se produce cuando alguien lo pide. El orden de los pasos no está dibujado a mano, sale de recorrer la consulta de verdad.',
    'Los pasos se avanzan con un botón, a tu ritmo: no hay animación automática.',
    'El registro es una lista ordenada que un lector de pantalla puede recorrer, y el último paso se anuncia.',
  ],
  related: ['manual/csharp/linq-sin-misterio', 'manual/dotnet/ef-core-con-cuidado', 'lab/async-en-paralelo'],
}

const PEDIDOS = [
  { id: 1, cliente: 'Ana', total: 250_000 },
  { id: 2, cliente: 'Beto', total: 80_000 },
  { id: 3, cliente: 'Carla', total: 410_000 },
  { id: 4, cliente: 'Dani', total: 120_000 },
  { id: 5, cliente: 'Eva', total: 95_000 },
  { id: 6, cliente: 'Fabio', total: 300_000 },
  { id: 7, cliente: 'Gina', total: 60_000 },
  { id: 8, cliente: 'Hugo', total: 150_000 },
]
type Pedido = (typeof PEDIDOS)[number]
type Paso = { texto: string; pedido?: number }

const fmt = (n: number) => n.toLocaleString('es-CO')

// Los tres operadores, como iteradores perezosos que anotan lo que hacen
function* donde(origen: Iterable<Pedido>, log: Paso[]) {
  for (const p of origen) {
    const pasa = p.total > 100_000
    log.push({ pedido: p.id, texto: `Where mira el pedido ${p.id} (${p.cliente}, ${fmt(p.total)}): ${pasa ? 'pasa' : 'no pasa'}` })
    if (pasa) yield p
  }
}
function* seleccionar(origen: Iterable<Pedido>, log: Paso[]) {
  for (const p of origen) {
    log.push({ pedido: p.id, texto: `Select convierte el pedido ${p.id} en «${p.cliente}»` })
    yield p.cliente
  }
}
function* tomar(origen: Iterable<string>, n: number, log: Paso[]) {
  if (n <= 0) return
  let i = 0
  for (const x of origen) {
    log.push({ texto: `Take entrega «${x}» (${++i} de ${n})` })
    yield x
    if (i >= n) {
      log.push({ texto: 'Take ya tiene dos: deja de pedir elementos y la consulta termina' })
      return
    }
  }
}

function recorrer(modo: 'diferida' | 'tolist'): Paso[] {
  const log: Paso[] = []
  const filtrados = donde(PEDIDOS, log)
  const origen = modo === 'tolist' ? [...filtrados] : filtrados // ToList() recorre todo aquí
  if (modo === 'tolist') log.push({ texto: 'ToList() terminó: la lista tiene los pedidos que pasaron' })
  for (const _ of tomar(seleccionar(origen, log), 2, log)) void _ // el foreach que recorre la consulta
  return log
}

const CODIGO = {
  diferida: 'pedidos.Where(p => p.Total > 100_000)\n       .Select(p => p.Cliente)\n       .Take(2)',
  tolist: 'pedidos.Where(p => p.Total > 100_000)\n       .ToList()\n       .Select(p => p.Cliente)\n       .Take(2)',
}

export default function LinqPasoAPaso() {
  const [modo, setModo] = useState<'diferida' | 'tolist'>('diferida')
  const [visibles, setVisibles] = useState(0)
  const pasos = useMemo(() => recorrer(modo), [modo])
  const mirados = new Set(pasos.filter((p) => p.texto.startsWith('Where')).map((p) => p.pedido))
  const hasta = pasos.slice(0, visibles)
  const miradosAhora = new Set(hasta.filter((p) => p.texto.startsWith('Where')).map((p) => p.pedido))
  const terminado = visibles >= pasos.length

  const cambiar = (m: 'diferida' | 'tolist') => {
    setModo(m)
    setVisibles(0)
  }

  return (
    <div className="w-72 max-w-full text-xs">
      <div role="group" aria-label="Forma de la consulta" className="mb-2 inline-flex rounded-lg bg-surface/60 p-0.5">
        {(['diferida', 'tolist'] as const).map((m) => (
          <button
            key={m}
            aria-pressed={modo === m}
            onClick={() => cambiar(m)}
            className={`min-h-8 rounded-md px-2.5 ${modo === m ? 'bg-surface text-ink shadow-sm' : 'text-ink-soft'}`}
          >
            {m === 'diferida' ? 'Diferida' : 'ToList() antes de Take'}
          </button>
        ))}
      </div>
      <pre className="overflow-x-auto rounded-lg bg-surface/60 p-2 font-mono text-[10px] leading-snug">{CODIGO[modo]}</pre>

      <ul aria-hidden className="mt-2 flex gap-1">
        {PEDIDOS.map((p) => (
          <li
            key={p.id}
            className={`grid size-7 place-items-center rounded-md tabular-nums ${
              miradosAhora.has(p.id) ? 'bg-sage-deep text-cream' : terminado && !mirados.has(p.id) ? 'bg-surface/40 text-ink-soft line-through' : 'bg-surface/80'
            }`}
          >
            {p.id}
          </li>
        ))}
      </ul>
      <p className="mt-1 text-ink-soft">
        Where miró {miradosAhora.size} de {PEDIDOS.length} pedidos{terminado && mirados.size < PEDIDOS.length ? `; ${PEDIDOS.length - mirados.size} no se miraron nunca` : ''}.
      </p>

      <ol aria-live="polite" className="mt-2 max-h-40 space-y-1 overflow-y-auto rounded-lg bg-surface/40 p-2 leading-snug" tabIndex={0} aria-label="Pasos de la consulta">
        {hasta.length === 0 && <li className="text-ink-soft">Todavía no se recorrió nada: la consulta solo está escrita.</li>}
        {hasta.map((p, i) => (
          <li key={i}>{p.texto}</li>
        ))}
      </ol>

      <div className="mt-2 flex gap-3">
        <button disabled={terminado} onClick={() => setVisibles((v) => v + 1)} className="inline-flex min-h-8 items-center gap-1.5 text-ink-soft hover:text-sage-deep disabled:opacity-50">
          <StepForward size={12} aria-hidden /> Siguiente paso
        </button>
        <button onClick={() => setVisibles(pasos.length)} className="min-h-8 text-ink-soft hover:text-sage-deep">
          Todo de una
        </button>
        <button onClick={() => setVisibles(0)} className="inline-flex min-h-8 items-center gap-1.5 text-ink-soft hover:text-sage-deep">
          <RotateCcw size={12} aria-hidden /> Repetir
        </button>
      </div>
    </div>
  )
}
