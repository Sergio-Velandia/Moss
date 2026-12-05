---
title: Tipos y null en C#: lo que puede faltar, dicho en el tipo
description: Tipos de valor y de referencia, los tipos que aceptan null y los que no, los operadores ?. ?? y ! (que es una promesa, no una comprobación), y los records para datos que no cambian.
type: manual
tags: [c#, tipos, null, nullable, records, guía de estudio]
technologies: [C#, .NET]
createdAt: 2026-12-05
related: [route/csharp-desde-los-tipos, manual/csharp/linq-sin-misterio, manual/dotnet/api-minima, manual/javascript/fetch-con-manejo-de-errores]
references: [Microsoft Learn: tipos de referencia que aceptan valores NULL | https://learn.microsoft.com/es-es/dotnet/csharp/nullable-references, Microsoft Learn: tipos de valor que aceptan valores NULL | https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/nullable-value-types, Microsoft Learn: registros | https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record, Microsoft Learn: miembros requeridos | https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/required]
---

> **Guía de estudio.** No sale de un proyecto publicado: está escrita a partir de la documentación oficial de Microsoft, con datos ficticios. Cuando la aplique en un proyecto real, sumará su «Así lo hice yo».

## Problema que resuelve

`NullReferenceException` es el error más común en C#: algo que se suponía que estaba, no estaba. Durante años, el lenguaje no tenía forma de decir «este valor puede faltar» en el tipo. Hoy sí: con los tipos de referencia que aceptan null activados, el compilador te avisa **antes de ejecutar** dónde un `null` podría colarse.

Es el **paso 1** de la ruta [C# desde los tipos](/rutas/csharp-desde-los-tipos).

## La idea en una imagen

Un tipo es **la etiqueta de una caja de envío**. `string` dice «aquí siempre hay un texto». `string?` dice «aquí puede haber un texto, o la caja puede venir vacía». Si la etiqueta es honesta, quien recibe la caja sabe si tiene que mirar antes de usarla. El compilador revisa las etiquetas; tú decides qué escribir en ellas.

## Valor y referencia

```mindmap
Tipos en C#
- De valor :: el dato en sí
  - int, decimal, bool, DateTime
  - struct propios
- De referencia :: una dirección al dato
  - string, clases, listas
  - record class
- Null :: lo que puede faltar
  - int? para valores
  - string? para referencias
```

En palabras: los tipos de valor guardan el dato en sí (`int`, `decimal`, `bool`, `DateTime` y los `struct` propios). Los tipos de referencia guardan una dirección hacia el dato (`string`, las clases, las listas, los `record class`). Y la posibilidad de que algo falte se marca con `?`: `int?` para valores y `string?` para referencias.

| | De valor | De referencia |
| --- | --- | --- |
| Ejemplos | `int`, `decimal`, `bool`, `DateTime`, `struct` | `string`, `class`, `List<T>`, `record` |
| Al asignar a otra variable | se copia el dato | se copia la dirección: las dos apuntan al mismo objeto |
| ¿Puede ser `null`? | solo si es `int?` (o `Nullable<int>`) | con referencias que aceptan null: solo si es `string?` |

Para dinero, `decimal`, nunca `double`: `0.1 + 0.2` en `double` no da exactamente `0.3`, y en una suma de facturas ese centavo aparece.

## Referencias que aceptan null

En los proyectos nuevos de .NET viene activado en el `.csproj`:

```xml
<Nullable>enable</Nullable>
```

Desde ahí, `string` significa «nunca null» y `string?`, «puede ser null». El compilador sigue el flujo y avisa:

```csharp
public record Cliente(string Nombre, string? Correo);

static string Saludo(Cliente c)
{
    // Advertencia: c.Correo puede ser null
    return $"Escribiremos a {c.Correo.ToLower()}";
}
```

Las advertencias no detienen la compilación. Para que sí lo hagan, en el `.csproj`:

```xml
<WarningsAsErrors>nullable</WarningsAsErrors>
```

## Los operadores

```csharp
string? correo = cliente.Correo;

int largo = correo?.Length ?? 0;        // ?. : si es null, todo da null; ?? : el valor de respaldo
correo ??= "sin-correo@ejemplo.com";    // ??= : asigna solo si era null
if (correo is not null) { /* aquí el compilador ya sabe que no es null */ }
```

```flow
# cliente?.Correo?.Length ?? 0
cliente :: ¿es null?
+ Sigue :: lee Correo | ! Corta :: todo da null
Correo :: ¿es null?
+ Sigue :: lee Length | ! Corta :: todo da null
+ ?? 0 :: si algo dio null, el resultado es 0
```

En palabras: `?.` revisa cada eslabón. Si `cliente` es null, la cadena se corta y todo da null; si no, lee `Correo`. Si `Correo` es null, también se corta; si no, lee `Length`. Al final, `?? 0` reemplaza cualquier null por 0.

### `!` es una promesa, no una comprobación

```csharp
var largo = cliente.Correo!.Length;
```

El operador `!` (perdonar null) **le dice al compilador que no avise**. No comprueba nada: si `Correo` es null, falla igual en ejecución. Úsalo solo cuando sabes algo que el compilador no puede saber, y escribe por qué en un comentario.

## Datos que no cambian: `record`

```csharp
public record Factura(string Numero, decimal Total, DateOnly Fecha);

var f1 = new Factura("F-001", 150_000m, new DateOnly(2026, 12, 5));
var f2 = f1 with { Total = 180_000m };   // una copia con un cambio; f1 sigue igual
Console.WriteLine(f1 == new Factura("F-001", 150_000m, new DateOnly(2026, 12, 5))); // True: compara por valor
```

- **Comparan por valor**: dos facturas con los mismos datos son iguales.
- **No cambian**: `with` crea una copia.
- **`required`** obliga a dar un valor al crear el objeto, si usas propiedades en lugar del constructor:

```csharp
public class Pedido
{
    public required string Cliente { get; init; }
    public decimal Total { get; init; }
}
```

## Cómo practicarlo

1. Crea un proyecto de consola con `dotnet new console` y comprueba que el `.csproj` tiene `<Nullable>enable</Nullable>`.
2. Escribe un `record Cliente(string Nombre, string? Correo)` y una función que use el correo sin comprobarlo. Lee la advertencia.
3. Arréglala tres veces: con `?.` y `??`, con `is not null`, y con `!`. Ejecuta la última con un correo null.
4. Agrega `<WarningsAsErrors>nullable</WarningsAsErrors>` y mira qué deja de compilar.

## Errores frecuentes

- **`!` para callar advertencias** en lugar de resolverlas.
- **Todo con `?`** «por si acaso»: si un valor nunca falta, el tipo debe decirlo.
- **`double` para dinero.**
- **Comparar clases por valor esperando que funcione**: las clases comparan por referencia; los `record`, por valor.
- **Desactivar `Nullable`** en un proyecto nuevo para quitarse las advertencias.

## Lista de comprobación

- [ ] El proyecto tiene `<Nullable>enable</Nullable>`, y las advertencias de null se tratan como errores.
- [ ] Lo que puede faltar lleva `?` en el tipo, y lo que no, no.
- [ ] Ningún `!` sin un comentario que diga por qué es seguro.
- [ ] El dinero es `decimal`.
- [ ] Los datos que no cambian son `record`.
