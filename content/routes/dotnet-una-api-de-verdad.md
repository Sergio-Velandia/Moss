---
title: .NET: una API de verdad
description: Una API mínima con ASP.NET Core que valida y responde bien, con la configuración y los secretos fuera del código, y una base de datos con Entity Framework Core sin consultas que se multiplican. Una ruta de estudio.
type: route
level: intermedio
order: 10
tags: [.net, asp.net core, api, entity framework core, configuración, ruta, guía de estudio]
technologies: [.NET, C#, ASP.NET Core, Entity Framework Core]
createdAt: 2026-12-05
steps: [manual/dotnet/api-minima, manual/dotnet/configuracion-y-secretos, manual/dotnet/ef-core-con-cuidado, lab/linq-paso-a-paso, lab/async-en-paralelo, manual/apis/idempotencia-en-pagos-y-webhooks]
---

## Para quién es

Para quien ya escribe C# y quiere un servicio HTTP que se pueda publicar: que responda con los códigos correctos, que no tenga claves en el repositorio y que no haga cien consultas donde bastaba una. Conviene haber hecho antes la ruta [C# desde los tipos](/rutas/csharp-desde-los-tipos).

> **Una ruta de estudio.** Sus tres guías de .NET no salen de un proyecto publicado: están escritas a partir de la documentación oficial de Microsoft, con datos ficticios.

## Qué vas a poder hacer al terminar

```mindmap
Al terminar la ruta
- La API :: que responde bien
  - 201, 400 y 404 donde corresponden
  - errores por campo
- La configuración :: fuera del código
  - user-secrets y variables de entorno
  - validada al arrancar
- Los datos :: con EF Core
  - ver el SQL de cada consulta
  - sin N+1
```

## Cómo seguirla

Los tres primeros pasos construyen la misma API, cada uno sobre el anterior. Las dos piezas del Laboratorio repasan lo que EF Core y los endpoints dan por sabido: cuándo se ejecuta una consulta LINQ y cómo esperar varias cosas a la vez. La última lectura cuenta un problema que toda API que recibe pagos o eventos termina teniendo.

| # | Paso | Para leer o probar |
| --- | --- | --- |
| 1 | La API | [Una API mínima con ASP.NET Core](/manual/dotnet/api-minima) |
| 2 | La configuración | [Configuración y secretos en .NET](/manual/dotnet/configuracion-y-secretos) |
| 3 | Los datos | [Entity Framework Core con cuidado](/manual/dotnet/ef-core-con-cuidado), con las piezas [LINQ paso a paso](/laboratorio/linq-paso-a-paso) y [Una por una o todas a la vez](/laboratorio/async-en-paralelo) |
| 4 | Lo que llega dos veces | [Idempotencia en pagos y webhooks](/manual/apis/idempotencia-en-pagos-y-webhooks) |

Marca cada paso como hecho al terminarlo: tu progreso se guarda en este navegador.
