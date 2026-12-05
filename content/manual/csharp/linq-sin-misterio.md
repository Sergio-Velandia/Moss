---
title: LINQ sin misterio: consultas, ejecución diferida y lo que cuesta
description: Where, Select, OrderBy y GroupBy con datos ficticios, por qué una consulta LINQ no hace nada hasta que la recorres, el doble recorrido que nadie ve, y la diferencia entre IEnumerable e IQueryable.
type: manual
tags: [c#, linq, colecciones, ejecución diferida, consultas, guía de estudio]
technologies: [C#, .NET]
createdAt: 2026-12-05
related: [route/csharp-desde-los-tipos, lab/linq-paso-a-paso, manual/dotnet/ef-core-con-cuidado, manual/sql/agrupar-con-group-by]
references: [Microsoft Learn: LINQ en C# | https://learn.microsoft.com/es-es/dotnet/csharp/linq/, Microsoft Learn: ejecución diferida y evaluación diferida | https://learn.microsoft.com/es-es/dotnet/standard/linq/deferred-execution-lazy-evaluation, Microsoft Learn: operadores de consulta estándar | https://learn.microsoft.com/es-es/dotnet/csharp/linq/standard-query-operators/]
---

> **Guía de estudio.** No sale de un proyecto publicado: está escrita a partir de la documentación oficial de Microsoft, con datos ficticios. Cuando la aplique en un proyecto real, sumará su «Así lo hice yo».

## Problema que resuelve

Filtrar, transformar, ordenar y agrupar colecciones es la mitad del trabajo de cualquier programa. LINQ lo hace en una línea que se lee casi como una frase. El problema es que esa línea **no hace lo que parece cuando parece**: no filtra al escribirla, sino al recorrerla, y si la recorres dos veces, filtra dos veces.

Es el **paso 2** de la ruta [C# desde los tipos](/rutas/csharp-desde-los-tipos).

## La idea en una imagen

Una consulta LINQ es **una receta, no un plato**. `pedidos.Where(...).Select(...)` escribe la receta: «de los pedidos, quédate con los grandes y dame el cliente». Nada se cocina hasta que alguien pide el plato con un `foreach`, un `ToList()` o un `Count()`. Y cada vez que lo piden, se cocina de nuevo desde los ingredientes.

## Los operadores de todos los días

```csharp
public record Pedido(int Id, string Cliente, string Ciudad, decimal Total);

var pedidos = new List<Pedido>
{
    new(1, "Ana", "Bogotá", 250_000m),
    new(2, "Beto", "Cali", 80_000m),
    new(3, "Carla", "Bogotá", 410_000m),
    new(4, "Dani", "Medellín", 120_000m),
};

var grandes = pedidos
    .Where(p => p.Total > 100_000m)          // filtra
    .OrderByDescending(p => p.Total)         // ordena
    .Select(p => $"{p.Cliente}: {p.Total:N0}"); // transforma

var porCiudad = pedidos
    .GroupBy(p => p.Ciudad)
    .Select(g => new { Ciudad = g.Key, Pedidos = g.Count(), Total = g.Sum(p => p.Total) });
```

| Para | Usa | Cuidado |
| --- | --- | --- |
| ¿Hay alguno? | `Any(...)` | sobre una consulta, `Count() > 0` la recorre entera para contar; `Any` para en el primero |
| El primero, si existe | `FirstOrDefault(...)` | `First(...)` lanza una excepción si no hay ninguno |
| Exactamente uno | `Single(...)` | lanza una excepción si hay cero o más de uno: úsalo cuando dos sería un error |
| Totales | `Sum`, `Count`, `Max`, `Average` | `Average` de una colección vacía lanza una excepción |

## La ejecución diferida

```flow
# Una consulta, de la receta al plato
Where y Select :: se describen, no se ejecutan
? ¿Alguien la recorre?
+ foreach, ToList, Count :: ahora sí se ejecuta, elemento por elemento | ! Nadie :: nunca se ejecutó
```

En palabras: escribir `Where` y `Select` solo describe la consulta. Se ejecuta cuando alguien la recorre, con un `foreach`, un `ToList()` o un `Count()`, y lo hace elemento por elemento. Si nadie la recorre, nunca se ejecutó.

Elemento por elemento significa que, con `Where`, `Select` y `Take`, **cada pedido pasa por toda la cadena antes de que entre el siguiente**. Con un `Take(2)` al final, LINQ deja de leer en cuanto tiene dos resultados: el resto de la lista ni se mira. La excepción son los operadores que necesitan ver todo antes de entregar el primero, como `OrderBy` o `GroupBy`: esos leen la colección entera en cuanto se les pide un elemento. En la pieza [LINQ paso a paso](/laboratorio/linq-paso-a-paso) se ve en qué orden pasa cada pedido y cuántos se evaluaron.

### El doble recorrido

```csharp
var grandes = pedidos.Where(p => EsGrande(p)); // receta

Console.WriteLine(grandes.Count());   // recorre la lista y llama a EsGrande con cada pedido
foreach (var p in grandes) { ... }     // la recorre otra vez, y llama a EsGrande otra vez
```

Con una lista en memoria cuesta poco. Con una consulta a una base de datos, o con una función cara dentro del `Where`, es **el doble de trabajo sin que se note en el código**. Si vas a usar el resultado más de una vez, materialízalo una vez:

```csharp
var grandes = pedidos.Where(p => EsGrande(p)).ToList(); // se ejecuta aquí, una sola vez
```

Y al revés: un `ToList()` en medio de una cadena larga, «para ver», crea una lista entera que nadie necesitaba.

## `IEnumerable` e `IQueryable`

| | `IEnumerable<T>` | `IQueryable<T>` |
| --- | --- | --- |
| De dónde | colecciones en memoria | una fuente que traduce, como Entity Framework |
| El `Where` | es código C# que se ejecuta aquí | es una expresión que se traduce a SQL |
| Lo que puedes escribir | cualquier C# | solo lo que el proveedor sabe traducir |

Con Entity Framework, `db.Pedidos.Where(p => p.Total > 100_000m)` no trae todos los pedidos para filtrarlos: envía un `WHERE` a la base de datos. Pero si en medio haces `.AsEnumerable()` o `.ToList()`, lo que viene después corre en memoria, con todas las filas ya traídas. Eso se cuenta en [Entity Framework Core con cuidado](/manual/dotnet/ef-core-con-cuidado).

## Cómo practicarlo

1. Con la lista de pedidos de arriba, escribe en un proyecto de consola las dos consultas y recórrelas.
2. Pon un `Console.WriteLine` dentro del `Where` y mira cuándo se imprime: al escribir la consulta, o al recorrerla.
3. Agrega `.Take(1)` al final y cuenta cuántas veces se imprimió.
4. Recorre la consulta dos veces y vuelve a contar. Después, agrega `.ToList()` y cuenta otra vez.

## Errores frecuentes

- **Recorrer dos veces una consulta cara** sin materializarla.
- **`Count() > 0`** en lugar de `Any()`.
- **`First`** cuando el resultado puede no existir.
- **Un `ToList()` en medio de una consulta a la base de datos**, que trae todas las filas para filtrar en memoria.
- **Efectos secundarios dentro de un `Select`**, que se ejecutan una vez por recorrido, o ninguna.

## Lista de comprobación

- [ ] Sabes en qué línea se ejecuta cada consulta, no solo dónde se escribe.
- [ ] Lo que se usa más de una vez se materializa una vez.
- [ ] `Any` para saber si hay alguno, `FirstOrDefault` si puede no haber.
- [ ] Con una base de datos, los filtros van antes de cualquier `ToList()` o `AsEnumerable()`.
