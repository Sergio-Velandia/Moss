import { useCallback, useEffect, useRef, useState } from 'react'
import { RotateCcw, Square } from 'lucide-react'
import type { LabMeta } from '../../lib/lab'

export const meta: LabMeta = {
  title: 'Un enjambre que construye la interfaz',
  description: 'Cinco cursores que se reparten las piezas de una página y la arman en paralelo: cada uno marca la caja de lo que construye y la descubre. Rehecha desde una referencia que rompía las reglas del movimiento.',
  technology: 'React',
  category: 'Movimiento',
  tags: ['enjambre', 'cursores', 'secuencia', 'paralelo', 'construcción', 'agentes'],
  createdAt: '2026-12-05',
  usage:
    'Cada cursor toma la siguiente pieza libre de una sola cola, va hasta ella, abre su caja de medidas y la descubre. Como son cinco a la vez, la página se arma en unos dos segundos aunque tenga doce piezas. «Detener» deja todo construido al instante; «Repetir» lo vuelve a armar.',
  notes: [
    'La página empieza completa en el HTML. El estado «sin construir» solo lo pone el JavaScript al arrancar: si no corre, se ve todo, quieto.',
    'Solo se animan transform y opacity: los cursores se mueven con translate, las cajas crecen con scale desde su esquina y el texto se descubre con clip-path.',
    'El texto nunca se reescribe letra a letra: está entero en el DOM desde el principio, y lo que se anima es la máscara.',
    'Las medidas se toman relativas al contenedor en cada paso, así que hacer scroll durante la construcción no desalinea nada.',
    'Con prefers-reduced-motion no hay cursores ni construcción: la página aparece entera.',
    'Los cursores y las cajas son decorativos (aria-hidden); el estado se anuncia solo al empezar y al terminar.',
  ],
  related: ['journal/de-una-referencia-a-una-pieza', 'manual/movimiento/direccion-de-secuencia', 'manual/movimiento/las-reglas-que-no-se-negocian', 'lab/escalonado-por-onda'],
}

// Colores de tokens de Moss, con texto de fondo encima: contraste alto en los dos temas
const AGENTES = [
  { nombre: 'Plan', color: 'var(--c-sage-deep)' },
  { nombre: 'Maqueta', color: 'var(--c-lavender-deep)' },
  { nombre: 'Texto', color: 'var(--c-accent)' },
  { nombre: 'Estilo', color: 'var(--c-ink-soft)' },
  { nombre: 'Revisión', color: 'var(--c-ink)' },
]

const css = `
.ej-pieza { transition: opacity 250ms linear; }
.ej-texto { transition: clip-path 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 120ms linear; }
.ej-oculta.ej-pieza { opacity: 0; }
.ej-oculta.ej-texto { opacity: 0; clip-path: inset(0 100% 0 0); }
.ej-cursor { transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1); }
.ej-caja { transform-origin: 0 0; transform: scale(0); opacity: 0; transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 120ms linear; }
.ej-caja.ej-abierta { transform: scale(1); opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .ej-pieza, .ej-texto, .ej-cursor, .ej-caja { transition: none; }
}
`

type Caja = { id: number; x: number; y: number; w: number; h: number; color: string; abierta: boolean }

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms))

export default function EnjambreQueConstruye() {
  const lienzo = useRef<HTMLDivElement>(null)
  const turno = useRef(0)
  const [construidas, setConstruidas] = useState<Set<number> | null>(null) // null: todo construido
  const [cursores, setCursores] = useState<{ x: number; y: number }[]>([])
  const [cajas, setCajas] = useState<Caja[]>([])
  const [avance, setAvance] = useState({ hechas: 0, total: 0 })
  const [estado, setEstado] = useState('')

  const terminar = useCallback(() => {
    turno.current++ // cualquier construcción en curso deja de valer
    setConstruidas(null)
    setCursores([])
    setCajas([])
  }, [])

  const construir = useCallback(async () => {
    const raiz = lienzo.current
    if (!raiz) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return terminar()
    const este = ++turno.current
    const vigente = () => este === turno.current
    const piezas = [...raiz.querySelectorAll<HTMLElement>('[data-pieza]')]
    const total = piezas.length
    const centro = { x: raiz.clientWidth / 2, y: raiz.clientHeight / 2 }

    setConstruidas(new Set())
    setCajas([])
    setCursores(AGENTES.map(() => centro))
    setAvance({ hechas: 0, total })
    setEstado('Construyendo la página')

    let siguiente = 0
    let hechas = 0
    // Medir relativo al contenedor, en cada paso: el scroll de la página no lo desalinea
    const medir = (el: HTMLElement) => {
      const a = el.getBoundingClientRect()
      const b = raiz.getBoundingClientRect()
      return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }
    }

    const trabajar = async (a: number) => {
      await espera(a * 120)
      while (vigente() && siguiente < total) {
        const i = siguiente++
        const r = medir(piezas[i])
        setCursores((c) => c.map((p, j) => (j === a ? { x: r.x + r.w * 0.7, y: r.y + r.h * 0.5 } : p)))
        await espera(220)
        if (!vigente()) return
        setCajas((c) => [...c, { id: i, ...r, color: AGENTES[a].color, abierta: false }])
        requestAnimationFrame(() => setCajas((c) => c.map((k) => (k.id === i ? { ...k, abierta: true } : k))))
        await espera(240)
        if (!vigente()) return
        setConstruidas((s) => new Set(s).add(i))
        setAvance({ hechas: ++hechas, total })
        await espera(260)
        setCajas((c) => c.filter((k) => k.id !== i))
      }
    }

    await Promise.all(AGENTES.map((_, a) => trabajar(a)))
    if (!vigente()) return
    setEstado(`Lista: ${total} piezas`)
    setCursores((c) => c.map((_, a) => ({ x: raiz.clientWidth - 70, y: raiz.clientHeight - 18 - a * 6 })))
    await espera(600)
    if (vigente()) setCursores([])
  }, [terminar])

  // Arranca en el cuadro siguiente al montarse (con el diseño ya pintado, para medir) y se detiene al desmontarse
  useEffect(() => {
    const contador = turno
    const id = requestAnimationFrame(() => void construir())
    return () => {
      cancelAnimationFrame(id)
      contador.current++
    }
  }, [construir])

  // Sin construcción en curso, todo está construido: así se ve también sin JavaScript
  // El número de cada pieza es su orden en el DOM, que es el orden de la cola
  const atributos = (i: number, tipo: 'pieza' | 'texto') => ({
    'data-pieza': '',
    className: `ej-${tipo}${construidas && !construidas.has(i) ? ' ej-oculta' : ''}`,
  })
  const p = { cab: 0, nav1: 1, nav2: 2, boton: 3, etiqueta: 4, titulo: 5, texto: 6, b1: 7, b2: 8, grafico: 9, pie1: 10, pie2: 11 }

  return (
    <div className="w-72 max-w-full">
      <style>{css}</style>
      <div ref={lienzo} className="relative overflow-clip rounded-xl border border-surface/70 bg-surface/50 p-3 text-[10px] leading-snug">
        <div className="flex items-center justify-between border-b border-ink/10 pb-2">
          <strong {...atributos(p.cab, 'texto')}>Moss</strong>
          <span className="flex gap-2 text-ink-soft">
            <span {...atributos(p.nav1, 'texto')}>Rutas</span>
            <span {...atributos(p.nav2, 'texto')}>Manual</span>
          </span>
          <span {...atributos(p.boton, 'pieza')}>
            <span className="rounded bg-ink px-1.5 py-0.5 text-cream">Entrar</span>
          </span>
        </div>
        <div className="grid grid-cols-[1.3fr_0.7fr] items-center gap-2 py-3">
          <div>
            <small {...atributos(p.etiqueta, 'texto')}>
              <span className="font-semibold text-sage-deep">Jardín digital</span>
            </small>
            <p {...atributos(p.titulo, 'texto')}>
              <span className="mt-1 block text-base leading-tight font-semibold">Sistemas que se sostienen.</span>
            </p>
            <p {...atributos(p.texto, 'texto')}>
              <span className="mt-1 block text-ink-soft">Guías, demos y rutas, probadas en proyectos reales.</span>
            </p>
            <div className="mt-2 flex gap-1.5">
              <span {...atributos(p.b1, 'pieza')}>
                <span className="rounded bg-ink px-1.5 py-0.5 text-cream">Empezar</span>
              </span>
              <span {...atributos(p.b2, 'pieza')}>
                <span className="rounded border border-ink/30 px-1.5 py-0.5">Ver rutas</span>
              </span>
            </div>
          </div>
          <div {...atributos(p.grafico, 'pieza')}>
            <div className="grid h-20 place-items-center rounded-lg bg-sage/25">
              <span className="block size-9 rounded-full border-4 border-sage-deep" />
            </div>
          </div>
        </div>
        <div className="flex justify-between border-t border-ink/10 pt-2 text-ink-soft">
          <span {...atributos(p.pie1, 'texto')}>Desde 2026</span>
          <span {...atributos(p.pie2, 'texto')}>Hecho a mano</span>
        </div>

        {/* La capa del enjambre: decorativa */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {cajas.map((k) => (
            <div
              key={k.id}
              className={`ej-caja absolute rounded-[3px] border ${k.abierta ? 'ej-abierta' : ''}`}
              style={{ left: k.x, top: k.y, width: k.w, height: k.h, borderColor: k.color }}
            >
              <span className="absolute top-full left-0 mt-0.5 rounded-sm px-1 font-mono text-[8px] whitespace-nowrap text-cream" style={{ background: k.color }}>
                {Math.round(k.w)} × {Math.round(k.h)}
              </span>
            </div>
          ))}
          {cursores.map((c, a) => (
            <div key={AGENTES[a].nombre} className="ej-cursor absolute top-0 left-0" style={{ transform: `translate(${c.x}px, ${c.y}px)` }}>
              <svg width="12" height="12" viewBox="0 0 16 16">
                <path d="M1 1L6 14L8.5 8.5L14 6L1 1Z" fill={AGENTES[a].color} />
              </svg>
              <span className="absolute top-2.5 left-2.5 rounded px-1 text-[8px] font-semibold whitespace-nowrap text-cream" style={{ background: AGENTES[a].color }}>
                {AGENTES[a].nombre}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center gap-3 text-xs">
        <button onClick={() => void construir()} className="inline-flex min-h-8 items-center gap-1.5 text-ink-soft hover:text-sage-deep">
          <RotateCcw size={12} aria-hidden /> Repetir
        </button>
        <button onClick={terminar} className="inline-flex min-h-8 items-center gap-1.5 text-ink-soft hover:text-sage-deep">
          <Square size={12} aria-hidden /> Detener
        </button>
        <span aria-hidden className="ml-auto tabular-nums text-ink-soft">
          {avance.total ? `${avance.hechas} de ${avance.total}` : ''}
        </span>
      </div>
      <p role="status" className="sr-only">
        {estado}
      </p>
    </div>
  )
}
