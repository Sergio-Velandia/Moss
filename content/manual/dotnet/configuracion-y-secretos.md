---
title: Configuración y secretos en .NET
description: El orden en que .NET lee appsettings, las variables de entorno y los argumentos; user-secrets para el desarrollo; el patrón de opciones con validación al arrancar; y por qué una clave nunca va en appsettings.json.
type: manual
tags: [.net, asp.net core, configuración, secretos, appsettings, variables de entorno, guía de estudio]
technologies: [.NET, C#, ASP.NET Core]
createdAt: 2026-12-05
related: [route/dotnet-una-api-de-verdad, manual/dotnet/api-minima, manual/apis/conectar-gemini, manual/despliegue/fase-legal-en-un-proyecto-personal]
references: [Microsoft Learn: configuración en ASP.NET Core | https://learn.microsoft.com/es-es/aspnet/core/fundamentals/configuration/, Microsoft Learn: almacenamiento seguro de secretos en desarrollo | https://learn.microsoft.com/es-es/aspnet/core/security/app-secrets, Microsoft Learn: patrón de opciones | https://learn.microsoft.com/es-es/aspnet/core/fundamentals/configuration/options]
---

> **Guía de estudio.** No sale de un proyecto publicado: está escrita a partir de la documentación oficial de Microsoft, con datos ficticios. Cuando la aplique en un proyecto real, sumará su «Así lo hice yo».

## Problema que resuelve

Toda aplicación tiene datos que cambian según dónde corre: la cadena de conexión de la base de datos, la dirección de un servicio, una clave de API. Escribirlos en el código obliga a cambiarlo para cada entorno. Escribirlos en `appsettings.json` es peor cuando son secretos: ese archivo va al repositorio, y un repositorio público lo publica.

.NET resuelve las dos cosas con un mismo sistema: varias fuentes de configuración, leídas en un orden fijo, donde la última gana.

Es el **paso 2** de la ruta [.NET: una API de verdad](/rutas/dotnet-una-api-de-verdad).

## La idea en una imagen

La configuración es **una pila de hojas de calcar**. Abajo, `appsettings.json` con los valores por defecto. Encima, la hoja del entorno, que cambia algunos. Encima, los secretos de tu equipo, y encima de todo, las variables de entorno del servidor. Lo que ves desde arriba es cada valor de la hoja más alta que lo escribió.

## El orden

```flow
# De abajo hacia arriba: la última gana
appsettings.json :: valores por defecto, en el repositorio
appsettings.Development.json :: los del entorno actual
User secrets :: solo en Development, fuera del repositorio
Variables de entorno :: las del servidor
+ Argumentos :: los de la línea de comandos, si los hay
```

En palabras: .NET lee primero `appsettings.json`, con los valores por defecto. Después, el archivo del entorno actual, como `appsettings.Development.json`. En desarrollo, los secretos de usuario, guardados fuera del repositorio. Luego las variables de entorno del servidor, y por último los argumentos de la línea de comandos. Si dos fuentes dan el mismo valor, gana la que se leyó después.

El entorno lo decide la variable `ASPNETCORE_ENVIRONMENT` (o `DOTNET_ENVIRONMENT`): `Development` en tu equipo, `Production` si no se dice nada.

## Lo que va en cada lugar

```json
{
  "Correo": {
    "Remitente": "avisos@ejemplo.com",
    "Servidor": "smtp.ejemplo.com",
    "Puerto": 587
  }
}
```

| Va en | Qué | Por qué |
| --- | --- | --- |
| `appsettings.json` | valores que no son secretos y valen por defecto | va al repositorio: cualquiera lo lee |
| `appsettings.Development.json` | lo que cambia en tu equipo y no es secreto | también va al repositorio |
| **User secrets** | claves y contraseñas para desarrollar | se guardan fuera de la carpeta del proyecto |
| **Variables de entorno** | todo lo de producción, secretos incluidos | las pone el servidor o el servicio que lo aloja |

## User secrets, para desarrollar

```bash
dotnet user-secrets init
dotnet user-secrets set "Correo:ClaveApi" "una-clave-de-prueba"
dotnet user-secrets list
```

- Se guardan en tu perfil de usuario (en Windows, dentro de `%APPDATA%\Microsoft\UserSecrets\`), **fuera de la carpeta del proyecto**: no pueden terminar en un commit por accidente.
- **No están cifrados.** Sirven para no publicar una clave, no para protegerla en un equipo compartido.
- **Solo se leen en `Development`.** En producción no existen.

## Variables de entorno, para producción

El separador de secciones `:` no siempre se puede usar en el nombre de una variable, así que se escribe con dos guiones bajos:

```bash
Correo__ClaveApi=la-clave-real
ConnectionStrings__Principal="Server=…;Database=…"
```

`Correo__ClaveApi` llega a la aplicación como `Correo:ClaveApi`, y gana sobre lo que digan los archivos.

## El patrón de opciones, con validación al arrancar

Leer `builder.Configuration["Correo:Puerto"]` en cualquier parte del código funciona, pero esparce cadenas por todo el programa y un error de escritura devuelve `null` sin avisar. Mejor una clase y una sola lectura:

```csharp
using System.ComponentModel.DataAnnotations;

public class OpcionesCorreo
{
    [Required] public string Remitente { get; set; } = "";
    [Required] public string Servidor { get; set; } = "";
    [Range(1, 65535)] public int Puerto { get; set; }
    [Required] public string ClaveApi { get; set; } = "";
}

builder.Services.AddOptions<OpcionesCorreo>()
    .Bind(builder.Configuration.GetSection("Correo"))
    .ValidateDataAnnotations()
    .ValidateOnStart();
```

Con `ValidateOnStart`, **si falta la clave o el puerto no tiene sentido, la aplicación no arranca**, con un mensaje que dice qué falta. Es mucho mejor que descubrirlo cuando se envía el primer correo.

Después se pide donde haga falta:

```csharp
using Microsoft.Extensions.Options;

app.MapPost("/avisos", (IOptions<OpcionesCorreo> opciones) =>
{
    var correo = opciones.Value; // ya validado al arrancar
    return TypedResults.Accepted("/avisos");
});
```

## Cómo practicarlo

1. En la API del [paso 1](/manual/dotnet/api-minima), agrega la sección `Correo` a `appsettings.json`, sin `ClaveApi`.
2. Registra `OpcionesCorreo` con `ValidateOnStart` y arranca: debe fallar diciendo que falta `ClaveApi`.
3. Agrégala con `dotnet user-secrets set` y vuelve a arrancar.
4. Cambia el puerto con la variable de entorno `Correo__Puerto` y comprueba que gana sobre el archivo.

## Errores frecuentes

- **Una clave en `appsettings.json`**, o en `appsettings.Development.json`, que también se sube.
- **Confiar en que user-secrets protege algo**: no está cifrado y no existe en producción.
- **`Correo:ClaveApi` como nombre de variable** en un sistema que no admite `:`.
- **Leer la configuración con cadenas sueltas** por todo el código.
- **Descubrir que falta un valor en producción**, en vez de al arrancar.

## Lista de comprobación

- [ ] Ningún secreto está en un archivo del repositorio, y lo revisaste en el historial, no solo en la versión actual.
- [ ] En desarrollo, los secretos están en user-secrets; en producción, en variables de entorno o en un gestor de secretos.
- [ ] Cada sección de configuración tiene su clase de opciones, validada al arrancar.
- [ ] Sabes qué valor gana cuando dos fuentes dicen cosas distintas.
