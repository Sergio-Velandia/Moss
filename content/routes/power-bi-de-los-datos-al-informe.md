---
title: Power BI: de los datos al informe
description: Preparar los datos con Power Query, darles forma de estrella y escribir medidas DAX que respondan bien a cada filtro. Una ruta de estudio, con una pieza para ver el contexto de filtro celda por celda.
type: route
level: inicial
order: 8
tags: [power bi, dax, power query, modelado, datos, ruta, guía de estudio]
technologies: [Power BI, DAX, Power Query]
createdAt: 2026-12-05
steps: [manual/powerbi/power-query-sin-sorpresas, manual/powerbi/modelo-en-estrella, manual/powerbi/contexto-de-filtro-en-dax, lab/contexto-de-filtro, manual/sql/reporte-mensual-con-variacion, journal/el-reporte-que-nadie-queria-hacer]
---

## Para quién es

Para quien ya hace reportes en Excel y quiere pasarlos a Power BI sin heredar sus problemas: totales que no cuadran, fórmulas que nadie entiende y un archivo que hay que rehacer cada mes. No hace falta saber DAX.

> **Una ruta de estudio.** Sus tres guías de Power BI no salen de un proyecto publicado: están escritas a partir de la documentación oficial de Microsoft, con datos ficticios.

## Qué vas a poder hacer al terminar

```mindmap
Al terminar la ruta
- Preparar :: Power Query
  - tipos con su configuración regional
  - pasos que no se rompen
- Modelar :: en estrella
  - hechos y dimensiones
  - relaciones de uno a varios
- Medir :: DAX
  - el contexto de filtro de cada celda
  - porcentajes que suman lo que deben
```

## Cómo seguirla

En el orden de un informe real: primero se preparan los datos, después se les da forma, y al final se mide. La pieza del Laboratorio va justo después de la guía de DAX, para ver con los propios ojos qué filtros tiene cada celda. Las dos últimas lecturas cuentan el mismo problema con SQL: un reporte mensual con su variación.

| # | Paso | Para leer o probar |
| --- | --- | --- |
| 1 | Preparar | [Power Query sin sorpresas](/manual/powerbi/power-query-sin-sorpresas) |
| 2 | Modelar | [El modelo en estrella en Power BI](/manual/powerbi/modelo-en-estrella) |
| 3 | Medir | [El contexto de filtro en DAX](/manual/powerbi/contexto-de-filtro-en-dax) y la pieza [El contexto de filtro, celda por celda](/laboratorio/contexto-de-filtro) |
| 4 | El mismo reporte en SQL | [Reporte de ventas mensual con variación](/manual/sql/reporte-mensual-con-variacion) y [El reporte que nadie quería hacer](/bitacora/el-reporte-que-nadie-queria-hacer) (bitácora) |

Marca cada paso como hecho al terminarlo: tu progreso se guarda en este navegador.
