---
title: async y await en C#: esperar sin bloquear
description: Qué hace de verdad await, por qué tres llamadas seguidas tardan la suma y con Task.WhenAll tardan la más lenta, por qué .Result y async void dan problemas, y cómo cancelar con CancellationToken.
type: manual
tags: [c#, async, await, task, concurrencia, cancelación, guía de estudio]
technologies: [C#, .NET]
createdAt: 2026-12-05
related: [route/csharp-desde-los-tipos, lab/async-en-paralelo, manual/dotnet/api-minima, manual/javascript/fetch-con-manejo-de-errores]
references: [Microsoft Learn: programación asincrónica con async y await | https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/, Microsoft Learn: método Task.WhenAll | https://learn.microsoft.com/es-es/dotnet/api/system.threading.tasks.task.whenall, Microsoft Learn: cancelación en subprocesos administrados | https://learn.microsoft.com/es-es/dotnet/standard/threading/cancellation-in-managed-threads]
---

> **Guía de estudio.** No sale de un proyecto publicado: está escrita a partir de la documentación oficial de Microsoft, con datos ficticios. Cuando la aplique en un proyecto real, sumará su «Así lo hice yo».

## Problema que resuelve

Casi todo lo lento en un programa es esperar: a una base de datos, a una API, a un archivo. Mientras espera, un hilo bloqueado no hace nada útil, y en un servidor web eso significa atender menos peticiones a la vez. `async` y `await` permiten esperar **sin ocupar un hilo**. Pero escritos sin cuidado, dan programas que esperan de más, se cuelgan o se tragan los errores.

Es el **paso 3** de la ruta [C# desde los tipos](/rutas/csharp-desde-los-tipos).

## La idea en una imagen

`await` es **dejar la olla al fuego y ponerse a picar**. No te quedas mirando la olla: la dejas, haces otra cosa, y vuelves cuando hierve. Esperar con `.Result` es quedarse de pie frente a la olla, con los brazos cruzados, aunque haya cebollas por picar.

## Lo que hace `await`

```csharp
public async Task<decimal> TotalDelClienteAsync(int id)
{
    var pedidos = await repositorio.PedidosDeAsync(id); // aquí el método se pausa y el hilo queda libre
    return pedidos.Sum(p => p.Total);                    // y sigue aquí cuando la consulta termina
}
```

- Un método `async` devuelve `Task` (o `Task<T>`): una promesa de un resultado que llegará.
- `await` **pausa el método**, no el hilo. El hilo vuelve al sistema y atiende otra cosa; cuando la tarea termina, el método sigue desde ahí.
- Sirve para **esperar entrada y salida** (red, disco, base de datos). Para un cálculo pesado en el procesador, `async` no lo acelera: el trabajo hay que hacerlo igual.

## Una por una, o todas a la vez

```csharp
// Una por una: tarda la suma
var clima = await ClimaAsync();     // 600 ms
var precios = await PreciosAsync(); // 900 ms
var noticias = await NoticiasAsync(); // 400 ms  → unos 1900 ms en total

// Todas a la vez: tarda la más lenta
var tClima = ClimaAsync();
var tPrecios = PreciosAsync();
var tNoticias = NoticiasAsync();
await Task.WhenAll(tClima, tPrecios, tNoticias); // → unos 900 ms
var (c, p, n) = (tClima.Result, tPrecios.Result, tNoticias.Result); // ya terminaron: .Result no bloquea aquí
```

```flow
# Tres llamadas que no dependen entre sí
? ¿Una necesita el resultado de otra?
+ No :: se lanzan las tres y Task.WhenAll espera a todas | ! Sí :: se esperan en orden, una tras otra
+ Tiempo :: el de la más lenta, no la suma
```

En palabras: si tres llamadas no dependen entre sí, se lanzan las tres y `Task.WhenAll` espera a que terminen todas, así que el tiempo total es el de la más lenta. Si una necesita el resultado de otra, no queda más que esperarlas en orden, y el tiempo es la suma.

En la pieza [Una por una o todas a la vez](/laboratorio/async-en-paralelo) se ven las dos líneas de tiempo con estas mismas llamadas ficticias.

Dos detalles de `Task.WhenAll`:

- **Si una falla, `await` lanza la primera excepción**, pero las demás tareas siguen hasta terminar. Los errores de todas quedan en la tarea que devolvió `WhenAll`.
- **Lanzar cientos a la vez** contra una API puede ganarte un límite de tasa. Para muchas, conviene limitar cuántas corren juntas.

## Lo que no se hace

| No | Por qué | En su lugar |
| --- | --- | --- |
| `.Result` o `.Wait()` sobre una tarea sin terminar | bloquea el hilo, y en algunos entornos con contexto de sincronización (aplicaciones de escritorio, ASP.NET clásico) se queda colgado para siempre | `await` |
| `async void` | nadie puede esperarlo ni atrapar sus excepciones, que terminan el proceso | `async Task`; `async void` solo en manejadores de eventos |
| Mezclar código síncrono y asíncrono a medias | un `.Result` en el medio deshace todo lo ganado | `async` de punta a punta |
| `Task.Run` para envolver una llamada de red | ocupa un hilo para esperar, justo lo que se quería evitar | el método `…Async` de la librería |

## Cancelar

Una petición web que el usuario abandonó, o una consulta que ya no hace falta, no debería seguir gastando. Los métodos asíncronos reciben un `CancellationToken`:

```csharp
public async Task<string> ResumenAsync(CancellationToken ct)
{
    var respuesta = await http.GetStringAsync("https://api.ejemplo.com/resumen", ct);
    return respuesta.Trim();
}

using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5)); // se cancela sola a los 5 s
var resumen = await ResumenAsync(cts.Token);
```

En ASP.NET Core, un endpoint puede recibir el `CancellationToken` como parámetro: se cancela cuando el cliente cierra la conexión. Pásalo hacia abajo, hasta la base de datos.

## Cómo practicarlo

1. En un proyecto de consola, simula tres llamadas con `await Task.Delay(600)`, `Task.Delay(900)` y `Task.Delay(400)`.
2. Mide con `Stopwatch` el tiempo de esperarlas una por una y con `Task.WhenAll`.
3. Haz que una lance una excepción y mira qué atrapa el `try` alrededor de `await Task.WhenAll(...)`.
4. Agrega un `CancellationTokenSource` de 500 ms y mira qué tareas alcanzan a terminar.

## Errores frecuentes

- **Esperar una por una** llamadas que no dependen entre sí.
- **`.Result` y `.Wait()`** en código que podía ser asíncrono.
- **`async void`** fuera de un manejador de eventos.
- **Olvidar el `await`**: la tarea se lanza, nadie la espera, y su excepción se pierde.
- **No pasar el `CancellationToken`** hacia abajo.

## Lista de comprobación

- [ ] Cada método que espera entrada y salida es `async Task` y usa `await`, de punta a punta.
- [ ] Las llamadas independientes se lanzan juntas y se esperan con `Task.WhenAll`.
- [ ] Ningún `.Result`, `.Wait()` ni `async void` fuera de su caso.
- [ ] Los métodos asíncronos reciben y pasan un `CancellationToken`.
