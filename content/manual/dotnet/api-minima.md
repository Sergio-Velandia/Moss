---
title: Una API mínima con ASP.NET Core
description: Un servicio HTTP en un solo archivo con .NET, con rutas, validación a mano que responde 400 con los errores, 201 con la dirección del recurso creado, y el documento OpenAPI que el proyecto ya trae.
type: manual
tags: [.net, asp.net core, api, minimal api, http, rest, guía de estudio]
technologies: [.NET, C#, ASP.NET Core]
createdAt: 2026-12-05
related: [route/dotnet-una-api-de-verdad, manual/dotnet/configuracion-y-secretos, manual/dotnet/ef-core-con-cuidado, manual/apis/idempotencia-en-pagos-y-webhooks]
references: [Microsoft Learn: API mínimas en ASP.NET Core | https://learn.microsoft.com/es-es/aspnet/core/fundamentals/minimal-apis, Microsoft Learn: crear respuestas en API mínimas | https://learn.microsoft.com/es-es/aspnet/core/fundamentals/minimal-apis/responses, Microsoft Learn: documentos OpenAPI en ASP.NET Core | https://learn.microsoft.com/es-es/aspnet/core/fundamentals/openapi/aspnetcore-openapi, .NET: directiva de soporte | https://dotnet.microsoft.com/es-es/platform/support/policy/dotnet-core]
---

> **Guía de estudio.** No sale de un proyecto publicado: está escrita a partir de la documentación oficial de Microsoft, con datos ficticios. Cuando la aplique en un proyecto real, sumará su «Así lo hice yo».

## Problema que resuelve

Una API que recibe un pedido, lo valida y lo guarda no necesita veinte archivos. Las **API mínimas** de ASP.NET Core la escriben en uno, con rutas declaradas como funciones. Lo que sí necesita, por pequeña que sea, es responder bien: el código de estado correcto, los errores que el cliente puede leer y la dirección de lo que creó.

Es el **paso 1** de la ruta [.NET: una API de verdad](/rutas/dotnet-una-api-de-verdad).

## Qué versión usar

**Revisado el 5 de diciembre de 2026.** .NET 10 es la versión con soporte a largo plazo (LTS) y .NET 11, publicada el 10 de noviembre de 2026, es de soporte estándar (STS). Las dos tienen soporte hasta noviembre de 2028. Todo lo de esta guía funciona igual en las dos. .NET 8 y .NET 9 ya no reciben actualizaciones de seguridad.

Para empezar:

```bash
dotnet new web -o PedidosApi
cd PedidosApi
dotnet add package Microsoft.AspNetCore.OpenApi
dotnet run
```

La plantilla `web` es la vacía; el paquete de OpenAPI se agrega aparte.

## La idea en una imagen

Una API es **la ventanilla de una oficina**. Cada ventanilla atiende un trámite (una ruta), revisa que el formulario esté completo antes de recibirlo (la validación), y si falta algo, lo devuelve diciendo qué (un 400 con los errores). Si lo recibe, entrega un comprobante con el número para consultarlo después (un 201 con la dirección).

## Una petición, de punta a punta

```flow
# POST /pedidos
Petición :: un JSON con el cliente y el total
Enlace :: ASP.NET Core lo convierte en un objeto
? ¿Los datos son válidos?
+ 201 Created :: con la dirección del pedido nuevo | ! 400 :: con los errores de cada campo
```

En palabras: llega una petición `POST /pedidos` con un JSON. ASP.NET Core lo convierte en un objeto de C#. El endpoint valida los datos: si son válidos, responde 201 Created con la dirección del pedido nuevo; si no, 400 con los errores de cada campo.

## El archivo entero

```csharp
using Microsoft.AspNetCore.Http.HttpResults;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOpenApi();

var app = builder.Build();
if (app.Environment.IsDevelopment()) app.MapOpenApi(); // el documento en /openapi/v1.json

var pedidos = new List<Pedido>(); // en memoria, para practicar; la base de datos es el paso 3
var siguienteId = 1;

var grupo = app.MapGroup("/pedidos");

grupo.MapGet("/", () => TypedResults.Ok(pedidos));

grupo.MapGet("/{id:int}", Results<Ok<Pedido>, NotFound> (int id) =>
    pedidos.FirstOrDefault(x => x.Id == id) is { } pedido
        ? TypedResults.Ok(pedido)
        : TypedResults.NotFound());

grupo.MapPost("/", Results<Created<Pedido>, ValidationProblem> (NuevoPedido datos) =>
{
    var errores = new Dictionary<string, string[]>();
    if (string.IsNullOrWhiteSpace(datos.Cliente)) errores["cliente"] = ["Escribe el cliente."];
    if (datos.Total <= 0) errores["total"] = ["El total debe ser mayor que cero."];
    if (errores.Count > 0) return TypedResults.ValidationProblem(errores);

    var pedido = new Pedido(siguienteId++, datos.Cliente.Trim(), datos.Total);
    pedidos.Add(pedido);
    return TypedResults.Created($"/pedidos/{pedido.Id}", pedido);
});

app.Run();

public record NuevoPedido(string Cliente, decimal Total);
public record Pedido(int Id, string Cliente, decimal Total);
```

- **`MapGroup`** junta las rutas que comparten prefijo.
- **`{id:int}`** es una restricción: `/pedidos/abc` no llega al endpoint; responde 404.
- **`TypedResults`** y **`Results<…>`** declaran en el tipo qué puede responder el endpoint. El documento OpenAPI lo usa para describir cada respuesta.
- **`ValidationProblem`** responde 400 con un cuerpo estándar (*problem details*) que trae los errores por campo. El cliente sabe qué arreglar sin leer el código.
- **`Created`** responde 201 con la cabecera `Location`: la dirección del recurso nuevo.

## Probarla

```bash
curl -i -X POST http://localhost:5000/pedidos -H "Content-Type: application/json" -d '{"cliente":"Ana","total":250000}'
curl -i -X POST http://localhost:5000/pedidos -H "Content-Type: application/json" -d '{"cliente":"","total":0}'
curl -i http://localhost:5000/pedidos/1
```

El puerto real lo dice `dotnet run` al arrancar (y está en `Properties/launchSettings.json`). La primera petición debe dar 201 con `Location: /pedidos/1`; la segunda, 400 con los dos errores; la tercera, 200 con el pedido.

## Lo que falta para producción

Esta API es para aprender la forma. Antes de publicar una de verdad:

- **Una base de datos**, en lugar de la lista en memoria: el [paso 3](/manual/dotnet/ef-core-con-cuidado).
- **La configuración y los secretos** fuera del código: el [paso 2](/manual/dotnet/configuracion-y-secretos).
- **Autenticación** si no es pública, y **HTTPS**.
- **Idempotencia** si un cliente puede reintentar un `POST`: ver [Idempotencia en pagos y webhooks](/manual/apis/idempotencia-en-pagos-y-webhooks).
- **`async` de punta a punta** con la base de datos, como en [async y await](/manual/csharp/async-await).

## Errores frecuentes

- **Responder 200 a todo**, también cuando algo se creó o cuando los datos estaban mal.
- **Un 500 por datos inválidos**: validar antes de usar, y responder 400.
- **Errores como texto suelto** en lugar de *problem details* por campo.
- **Publicar el documento OpenAPI en producción** sin decidirlo.
- **Una lista estática compartida** entre peticiones en una API de verdad: no es segura con varias peticiones a la vez.

## Lista de comprobación

- [ ] Cada endpoint declara qué respuestas puede dar, con `TypedResults`.
- [ ] Los datos se validan antes de usarlos, y los errores salen como 400 con el detalle por campo.
- [ ] Crear responde 201 con `Location`, y no encontrar, 404.
- [ ] Probaste con `curl` el caso válido, el inválido y el que no existe.
- [ ] Sabes qué versión de .NET usas y hasta cuándo tiene soporte.
