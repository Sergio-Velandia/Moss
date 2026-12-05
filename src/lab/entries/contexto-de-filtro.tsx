import { useState } from 'react'
import type { LabMeta } from '../../lib/lab'

export const meta: LabMeta = {
  title: 'El contexto de filtro, celda por celda',
  description: 'Una matriz como la de Power BI, con ventas ficticias por ciudad y año: elige una fila y mira qué filtros tiene esa celda y cómo los cambia cada medida.',
  technology: 'React',
  category: 'Datos',
  tags: ['power bi', 'dax', 'contexto de filtro', 'calculate', 'matriz'],
  createdAt: '2026-12-05',
  usage:
    'La segmentación de arriba pone un filtro por año en todas las celdas. Cada fila agrega el suyo por ciudad, y la fila de total no lo tiene. Elige una fila para ver, medida por medida, con qué filtros se calcula: «Ventas» los usa tal cual, «Todas las ciudades» quita el de ciudad con REMOVEFILTERS, y el porcentaje ingenuo divide un número entre sí mismo.',
  notes: [
    'Las medidas son funciones de JavaScript que imitan a DAX sobre seis filas ficticias. Sirven para ver el contexto, no reemplazan a Power BI.',
    'Las filas son botones: se eligen con el teclado y el detalle se anuncia en una región aria-live.',
    'No hay animación: los números cambian de una vez.',
  ],
  related: ['manual/powerbi/contexto-de-filtro-en-dax', 'manual/powerbi/modelo-en-estrella'],
}

// Seis filas ficticias: la tabla de hechos
const VENTAS = [
  { ciudad: 'Bogotá', año: 2025, importe: 1200 },
  { ciudad: 'Bogotá', año: 2026, importe: 1500 },
  { ciudad: 'Medellín', año: 2025, importe: 800 },
  { ciudad: 'Medellín', año: 2026, importe: 1100 },
  { ciudad: 'Cali', año: 2025, importe: 500 },
  { ciudad: 'Cali', año: 2026, importe: 600 },
]
const CIUDADES = ['Bogotá', 'Medellín', 'Cali']

type Filtros = { ciudad?: string; año?: number }

// [Ventas] = SUM(Ventas[Importe]), evaluada con los filtros que se le pasen
const ventas = (f: Filtros) =>
  VENTAS.filter((v) => (f.ciudad === undefined || v.ciudad === f.ciudad) && (f.año === undefined || v.año === f.año)).reduce((s, v) => s + v.importe, 0)

// DIVIDE: vacío si el denominador es 0
const dividir = (a: number, b: number) => (b === 0 ? null : a / b)

const numero = (n: number) => n.toLocaleString('es-CO')
const porcentaje = (n: number | null) => (n === null ? '(vacío)' : `${(n * 100).toLocaleString('es-CO', { maximumFractionDigits: 1 })} %`)
const describir = (f: Filtros) => {
  const partes = [f.ciudad && `Ciudad = ${f.ciudad}`, f.año && `Año = ${f.año}`].filter(Boolean)
  return partes.length ? partes.join(', ') : 'sin filtros'
}

export default function ContextoDeFiltro() {
  const [año, setAño] = useState<number | undefined>(2026)
  const [fila, setFila] = useState<string | undefined>('Medellín')

  const filas = [...CIUDADES, undefined] // undefined: la fila de total
  const contexto = (ciudad?: string): Filtros => ({ ciudad, año })
  const celda = contexto(fila)
  const sinCiudad = { ...celda, ciudad: undefined }

  return (
    <div className="w-72 max-w-full text-xs">
      <div role="group" aria-label="Segmentación por año" className="mb-2 inline-flex rounded-lg bg-surface/60 p-0.5">
        {[undefined, 2025, 2026].map((a) => (
          <button
            key={String(a)}
            aria-pressed={año === a}
            onClick={() => setAño(a)}
            className={`min-h-8 rounded-md px-2.5 ${año === a ? 'bg-surface text-ink shadow-sm' : 'text-ink-soft'}`}
          >
            {a ?? 'Todos los años'}
          </button>
        ))}
      </div>

      <table className="w-full text-left tabular-nums">
        <caption className="sr-only">Ventas ficticias por ciudad{año ? ` en ${año}` : ''}</caption>
        <thead className="text-ink-soft">
          <tr>
            <th scope="col" className="pb-1 font-medium">Ciudad</th>
            <th scope="col" className="pb-1 text-right font-medium">Ventas</th>
            <th scope="col" className="pb-1 text-right font-medium">% del total</th>
          </tr>
        </thead>
        <tbody>
          {filas.map((c) => {
            const f = contexto(c)
            const elegida = fila === c
            return (
              <tr key={c ?? 'total'} className={`${c ? '' : 'border-t border-ink/15 font-semibold'} ${elegida ? 'bg-sage/25' : ''}`}>
                <th scope="row" className="py-0.5 font-normal">
                  <button aria-pressed={elegida} onClick={() => setFila(c)} className="min-h-8 w-full text-left underline-offset-2 hover:underline">
                    {c ?? 'Total'}
                  </button>
                </th>
                <td className="text-right">{numero(ventas(f))}</td>
                <td className="text-right">{porcentaje(dividir(ventas(f), ventas({ ...f, ciudad: undefined })))}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div aria-live="polite" className="mt-3 rounded-lg bg-surface/60 p-2.5 leading-relaxed">
        <p>
          <strong>Filtros de la celda:</strong> {describir(celda)}
        </p>
        <ul className="mt-1.5 space-y-1">
          <li>
            <code>[Ventas]</code> con {describir(celda)}: <strong>{numero(ventas(celda))}</strong>
          </li>
          <li>
            <code>REMOVEFILTERS(Ciudad)</code> deja {describir(sinCiudad)}: <strong>{numero(ventas(sinCiudad))}</strong>
          </li>
          <li>
            % del total = {numero(ventas(celda))} ÷ {numero(ventas(sinCiudad))} = <strong>{porcentaje(dividir(ventas(celda), ventas(sinCiudad)))}</strong>
          </li>
          <li className="text-ink-soft">
            El ingenuo, <code>[Ventas] / SUM(Importe)</code>, divide {numero(ventas(celda))} entre sí mismo: {porcentaje(dividir(ventas(celda), ventas(celda)))}
          </li>
        </ul>
      </div>
    </div>
  )
}
