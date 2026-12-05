---
title: El contexto de filtro en DAX, y lo que hace CALCULATE
description: Por qué la misma medida da un número distinto en cada celda, la diferencia entre contexto de fila y contexto de filtro, cómo CALCULATE cambia los filtros, y el porcentaje del total que casi todos escriben mal la primera vez.
type: manual
tags: [power bi, dax, contexto de filtro, calculate, medidas, guía de estudio]
technologies: [Power BI, DAX]
createdAt: 2026-12-05
related: [route/power-bi-de-los-datos-al-informe, lab/contexto-de-filtro, manual/powerbi/modelo-en-estrella, manual/sql/agrupar-con-group-by]
references: [Microsoft Learn: información general sobre DAX | https://learn.microsoft.com/es-es/dax/dax-overview, Microsoft Learn: función CALCULATE | https://learn.microsoft.com/es-es/dax/calculate-function-dax, Microsoft Learn: función REMOVEFILTERS | https://learn.microsoft.com/es-es/dax/removefilters-function-dax, Microsoft Learn: función DIVIDE | https://learn.microsoft.com/es-es/dax/divide-function-dax]
---

> **Guía de estudio.** No sale de un proyecto publicado: está escrita a partir de la documentación oficial de Microsoft, con datos ficticios. Cuando la aplique en un proyecto real, sumará su «Así lo hice yo».

## Problema que resuelve

Escribes `Ventas = SUM(Ventas[Importe])`, la pones en una matriz por ciudad, y cada fila muestra un número distinto. Bien. Después quieres el porcentaje de cada ciudad sobre el total, escribes `[Ventas] / SUM(Ventas[Importe])`, y todas las filas dicen 100 %.

Ahí aparece la idea central de DAX: **una medida no tiene un valor; tiene un valor en cada contexto**. Entender qué contexto tiene cada celda es entender DAX. El resto son funciones.

Es el **paso 3** de la ruta [Power BI: de los datos al informe](/rutas/power-bi-de-los-datos-al-informe).

## La idea en una imagen

Una medida es **una pregunta que cada celda hace por su cuenta**: «¿cuánto vendimos?». La celda de Medellín en 2026 la hace con dos papelitos pegados, «Ciudad = Medellín» y «Año = 2026», y solo mira las ventas que cumplen los dos. Esos papelitos son el contexto de filtro. `CALCULATE` es la mano que, antes de preguntar, quita, cambia o agrega papelitos.

## Dos contextos

```mindmap
Contextos en DAX
- Contexto de filtro :: qué filas se ven
  - lo ponen las filas, columnas y segmentaciones
  - lo cambia CALCULATE
- Contexto de fila :: cuál fila es esta
  - en columnas calculadas
  - en iteradores como SUMX
- Transición de contexto :: de fila a filtro
  - CALCULATE convierte la fila en filtros
  - toda medida trae un CALCULATE implícito
```

En palabras: el contexto de filtro dice qué filas se ven, y lo ponen las filas, las columnas y las segmentaciones del objeto visual; `CALCULATE` lo cambia. El contexto de fila dice cuál es la fila actual, y existe en las columnas calculadas y en los iteradores como `SUMX`. La transición de contexto convierte la fila actual en filtros, y la hace `CALCULATE`, también el que trae implícito cada medida.

- **Contexto de filtro.** Una matriz con ciudades en las filas y años en las columnas da a cada celda su propio filtro. La fila de total no filtra la ciudad. Una segmentación agrega un filtro a todas.
- **Contexto de fila.** En una columna calculada, `Ventas[Cantidad] * Ventas[Precio]` se evalúa una vez por fila, con los valores de esa fila. En `SUMX(Ventas, Ventas[Cantidad] * Ventas[Precio])` pasa lo mismo, dentro de la iteración.

**Un contexto de fila no filtra.** Dentro de una columna calculada, `SUM(Ventas[Importe])` suma toda la tabla, no la fila: hay fila, pero no hay filtro.

## CALCULATE cambia los filtros

`CALCULATE(expresión, filtros…)` evalúa la expresión después de modificar el contexto de filtro:

```dax
Ventas = SUM ( Ventas[Importe] )

Ventas Bogotá = CALCULATE ( [Ventas], Cliente[Ciudad] = "Bogotá" )

Ventas todas las ciudades = CALCULATE ( [Ventas], REMOVEFILTERS ( Cliente[Ciudad] ) )
```

- Un filtro sobre una columna **reemplaza** el filtro que ya hubiera en esa columna. En la fila de Medellín, `[Ventas Bogotá]` da las de Bogotá: el filtro de la fila se sustituyó.
- `REMOVEFILTERS` (o `ALL`, usado como filtro) **quita** el filtro de esa columna, y deja los demás. Si también hay un filtro por año, se mantiene.

## El porcentaje del total, bien hecho

```dax
% del total =
DIVIDE (
    [Ventas],
    CALCULATE ( [Ventas], REMOVEFILTERS ( Cliente[Ciudad] ) )
)
```

```flow
# La celda de Medellín en 2026
Contexto :: Ciudad = Medellín, Año = 2026
Numerador :: las ventas de Medellín en 2026
Denominador :: CALCULATE quita la ciudad y deja el año
+ Resultado :: la parte de Medellín en las ventas de 2026
```

En palabras: la celda de Medellín en 2026 tiene dos filtros, ciudad y año. El numerador usa los dos: las ventas de Medellín en 2026. El denominador quita solo el filtro de ciudad y conserva el del año, así que da todas las ventas de 2026. El resultado es la parte de Medellín dentro de ese año.

Por qué el intento ingenuo da 100 %: `SUM(Ventas[Importe])` en el denominador se evalúa **en el mismo contexto** que el numerador, así que en cada fila divide un número entre sí mismo.

`DIVIDE` en lugar de `/`: si el denominador es 0 o está vacío, devuelve vacío (o el valor alternativo que le pases) en vez de un error.

## La transición de contexto

Cuando `CALCULATE` se evalúa donde hay un contexto de fila, convierte esa fila en filtros. Y **toda medida lleva un `CALCULATE` implícito**. Por eso esto funciona:

```dax
Ventas del mejor día =
MAXX ( VALUES ( Fecha[Fecha] ), [Ventas] )
```

`MAXX` recorre las fechas (contexto de fila), y en cada una `[Ventas]` se evalúa filtrada por **esa** fecha: la transición convierte la fila en un filtro. Si en lugar de la medida escribieras `SUM(Ventas[Importe])`, sin `CALCULATE`, sumaría todas las ventas visibles en cada vuelta, y el máximo sería el total.

## Medidas, no columnas calculadas

| | Columna calculada | Medida |
| --- | --- | --- |
| Se calcula | al actualizar los datos, fila por fila | al consultar, en cada celda |
| Ocupa memoria | sí, una columna más | no |
| Responde a las segmentaciones | no | sí |
| Sirve para | filtrar o agrupar por ella | sumar, contar, comparar |

Si el resultado depende de lo que la persona filtró, es una medida.

## Cómo practicarlo

En la pieza [El contexto de filtro, celda por celda](/laboratorio/contexto-de-filtro) se ve con datos ficticios qué filtros tiene cada celda y cómo cambian el número las tres medidas de esta guía. Después, en Power BI Desktop con el modelo del [paso 2](/manual/powerbi/modelo-en-estrella):

1. Crea `[Ventas]` y ponla en una matriz por ciudad y año.
2. Crea `% del total` con el denominador ingenuo y mira el 100 %.
3. Cámbialo por la versión con `REMOVEFILTERS` y comprueba que cada año suma 100 %.
4. Prueba `REMOVEFILTERS(Cliente)` (toda la tabla) y mira qué cambia.

## Errores frecuentes

- **Esperar que una medida tenga un solo valor.**
- **Dividir con `/`** y ver errores cuando un filtro deja el denominador vacío.
- **Columnas calculadas para todo**, que no responden a las segmentaciones y engordan el modelo.
- **Quitar filtros de toda la tabla** cuando solo había que quitar el de una columna.
- **Agregar en un iterador sin medida**, y perder la transición de contexto.

## Lista de comprobación

- [ ] Sabes qué filtros tiene cada celda del objeto visual.
- [ ] Lo que depende de los filtros es una medida, no una columna calculada.
- [ ] Los porcentajes usan `CALCULATE` con `REMOVEFILTERS` sobre la columna justa, y `DIVIDE`.
- [ ] Dentro de los iteradores llamas a medidas cuando necesitas el filtro de cada fila.
