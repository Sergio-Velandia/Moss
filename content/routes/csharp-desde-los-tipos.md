---
title: C# desde los tipos: null, LINQ y async
description: Las tres ideas de C# que más errores evitan, con un tipo que dice qué puede faltar, consultas que se ejecutan cuando se recorren y esperas que no bloquean. Una ruta de estudio, con dos piezas para verlo funcionar.
type: route
level: inicial
order: 9
tags: [c#, .net, tipos, null, linq, async, ruta, guía de estudio]
technologies: [C#, .NET]
createdAt: 2026-12-05
steps: [manual/csharp/tipos-y-null, manual/csharp/linq-sin-misterio, lab/linq-paso-a-paso, manual/csharp/async-await, lab/async-en-paralelo]
---

## Para quién es

Para quien ya programa en otro lenguaje (JavaScript, Python) y llega a C#, o para quien lo usa pero se topa seguido con `NullReferenceException`, consultas que tardan sin razón aparente o programas que se cuelgan esperando. No es un curso de sintaxis: son las tres ideas que más cambian el código.

> **Una ruta de estudio.** Sus guías no salen de un proyecto publicado: están escritas a partir de la documentación oficial de Microsoft, con datos ficticios.

## Qué vas a poder hacer al terminar

```mindmap
Al terminar la ruta
- Tipos :: lo que puede faltar, en el tipo
  - referencias que aceptan null
  - records para datos que no cambian
- LINQ :: consultas que se entienden
  - ejecución diferida
  - el doble recorrido que nadie ve
- async :: esperar sin bloquear
  - Task.WhenAll para lo independiente
  - cancelar con CancellationToken
```

## Cómo seguirla

Cada idea viene seguida de su pieza en el Laboratorio cuando se puede ver funcionando: el orden real en que LINQ evalúa una consulta, y la línea de tiempo de esperar una por una o todas a la vez.

| # | Paso | Para leer o probar |
| --- | --- | --- |
| 1 | Tipos | [Tipos y null en C#](/manual/csharp/tipos-y-null) |
| 2 | LINQ | [LINQ sin misterio](/manual/csharp/linq-sin-misterio) y la pieza [LINQ paso a paso](/laboratorio/linq-paso-a-paso) |
| 3 | async | [async y await en C#](/manual/csharp/async-await) y la pieza [Una por una o todas a la vez](/laboratorio/async-en-paralelo) |

Al terminar, la ruta [.NET: una API de verdad](/rutas/dotnet-una-api-de-verdad) usa estas tres ideas para construir un servicio. Marca cada paso como hecho al terminarlo: tu progreso se guarda en este navegador.
