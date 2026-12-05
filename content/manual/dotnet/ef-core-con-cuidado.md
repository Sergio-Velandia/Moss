---
title: Entity Framework Core con cuidado: del LINQ al SQL que de verdad corre
description: Un DbContext y sus migraciones, cómo ver el SQL que EF Core genera, la consulta N+1 que nadie escribió a propósito, proyectar con Select, AsNoTracking para leer, y por qué FromSqlRaw con texto concatenado es una inyección esperando.
type: manual
tags: [.net, entity framework core, orm, sql, linq, rendimiento, guía de estudio]
technologies: [.NET, C#, Entity Framework Core, SQL]
createdAt: 2026-12-05
related: [route/dotnet-una-api-de-verdad, manual/csharp/linq-sin-misterio, lab/linq-paso-a-paso, manual/sql/agrupar-con-group-by]
references: [Microsoft Learn: Entity Framework Core | https://learn.microsoft.com/es-es/ef/core/, Microsoft Learn: registro sencillo en EF Core | https://learn.microsoft.com/es-es/ef/core/logging-events-diagnostics/simple-logging, Microsoft Learn: carga de datos relacionados | https://learn.microsoft.com/es-es/ef/core/querying/related-data/, Microsoft Learn: consultas de seguimiento y sin seguimiento | https://learn.microsoft.com/es-es/ef/core/querying/tracking, Microsoft Learn: consultas SQL | https://learn.microsoft.com/es-es/ef/core/querying/sql-queries]
---

> **Guía de estudio.** No sale de un proyecto publicado: está escrita a partir de la documentación oficial de Microsoft, con datos ficticios. Cuando la aplique en un proyecto real, sumará su «Así lo hice yo».

## Problema que resuelve

Entity Framework Core deja escribir consultas a la base de datos en LINQ, con clases de C# en lugar de tablas. Es cómodo, y esconde lo importante: **el SQL que de verdad se ejecuta**. Una línea de LINQ inocente puede traer la tabla entera, o disparar cien consultas donde bastaba una.

La regla de esta guía es una sola: **mira el SQL**. El resto son formas de hacer que ese SQL sea el que querías.

Es el **paso 3** de la ruta [.NET: una API de verdad](/rutas/dotnet-una-api-de-verdad).

## La idea en una imagen

EF Core es **un traductor simultáneo**. Tú hablas LINQ, la base de datos entiende SQL, y él traduce. Casi siempre traduce bien. Pero si no escuchas lo que dice, no sabes si pediste «tráeme los pedidos de Ana» o «tráeme todos los pedidos y yo busco los de Ana».

## El contexto y las migraciones

```csharp
public class Cliente
{
    public int Id { get; set; }
    public required string Nombre { get; set; }
    public List<Pedido> Pedidos { get; set; } = [];
}

public class Pedido
{
    public int Id { get; set; }
    public decimal Total { get; set; }
    public int ClienteId { get; set; }
    public Cliente Cliente { get; set; } = null!;
}

public class TiendaDb(DbContextOptions<TiendaDb> opciones) : DbContext(opciones)
{
    public DbSet<Cliente> Clientes => Set<Cliente>();
    public DbSet<Pedido> Pedidos => Set<Pedido>();
}
```

El esquema de la base de datos sale de estas clases con **migraciones**:

```bash
dotnet add package Microsoft.EntityFrameworkCore.SqlServer   # o .Sqlite, para practicar
dotnet add package Microsoft.EntityFrameworkCore.Design      # lo necesita la herramienta de migraciones
dotnet tool install --global dotnet-ef
dotnet ef migrations add Inicial
dotnet ef database update
```

Cada migración es un archivo de C# en el proyecto: se revisa y se versiona como el resto del código.

## Ver el SQL

```csharp
// En desarrollo: cada consulta se escribe en la consola
builder.Services.AddDbContext<TiendaDb>(o => o
    .UseSqlServer(builder.Configuration.GetConnectionString("Principal"))
    .LogTo(Console.WriteLine, LogLevel.Information)
    .EnableSensitiveDataLogging(builder.Environment.IsDevelopment()));

// O una consulta concreta, sin ejecutarla
var sql = db.Pedidos.Where(p => p.Total > 100_000m).ToQueryString();
```

`EnableSensitiveDataLogging` muestra los valores de los parámetros: útil para depurar, y **solo en desarrollo**, porque escribe datos reales en el registro.

## Dónde se ejecuta cada parte

```flow
# Una consulta de EF Core
db.Pedidos :: IQueryable: todavía no hay SQL
Where y Select :: se traducen a WHERE y a las columnas pedidas
? ¿Hay un ToList o un AsEnumerable en medio?
+ No :: una sola consulta, y la base hace el trabajo | ! Sí :: lo que viene después corre en memoria, con todas las filas ya traídas
```

En palabras: `db.Pedidos` es un `IQueryable`, que todavía no generó SQL. Los `Where` y los `Select` se traducen a un `WHERE` y a las columnas pedidas. Si no hay un `ToList()` ni un `AsEnumerable()` en medio, todo viaja en una sola consulta y la base de datos hace el trabajo. Si los hay, lo que viene después corre en memoria, con todas las filas ya traídas.

Si EF Core no sabe traducir algo (por ejemplo, un método tuyo dentro del `Where`), **lanza una excepción** en lugar de traer la tabla en silencio. Es una buena noticia: el error aparece al probar.

## La consulta N+1

```csharp
// ❌ Una consulta por los clientes, y una más por cada cliente
var clientes = await db.Clientes.ToListAsync();
foreach (var c in clientes)
{
    var total = await db.Pedidos.Where(p => p.ClienteId == c.Id).SumAsync(p => p.Total);
}

// ✅ Una sola consulta, con solo lo que se necesita
var totales = await db.Clientes
    .Select(c => new { c.Nombre, Total = c.Pedidos.Sum(p => p.Total) })
    .ToListAsync();
```

Con 100 clientes, la primera versión hace 101 consultas. La segunda hace una, y trae dos columnas en lugar de entidades enteras.

- **Proyecta con `Select`** cuando solo necesitas leer: trae las columnas justas.
- **`Include`** cuando de verdad necesitas las entidades relacionadas completas.
- **La carga diferida está apagada por defecto** en EF Core, y conviene dejarla así: es la forma más fácil de escribir un N+1 sin verlo.

## Leer sin seguimiento

Por defecto, EF Core **sigue** cada entidad que trae, para detectar cambios y guardarlos con `SaveChanges`. Para una consulta que solo se va a mostrar, ese seguimiento es trabajo de más:

```csharp
var pedidos = await db.Pedidos.AsNoTracking().Where(p => p.Total > 100_000m).ToListAsync();
```

Una proyección con `Select` a un tipo que no es una entidad tampoco se sigue.

## SQL a mano, sin inyección

```csharp
// ✅ La interpolación se convierte en parámetros
var resultado = db.Pedidos.FromSql($"SELECT * FROM Pedidos WHERE ClienteId = {id}");

// ❌ Texto concatenado: si id viene del usuario, es una inyección de SQL
var peligroso = db.Pedidos.FromSqlRaw("SELECT * FROM Pedidos WHERE ClienteId = " + id);
```

`FromSql` con una cadena interpolada parece concatenar, pero no lo hace: cada `{valor}` se envía como parámetro. `FromSqlRaw` toma el texto tal cual.

## Cómo practicarlo

1. Conecta la API del [paso 1](/manual/dotnet/api-minima) a SQLite (`UseSqlite`) con el contexto de arriba, y crea la base con una migración.
2. Siembra 50 clientes ficticios con 3 pedidos cada uno.
3. Activa `LogTo` y escribe la versión N+1: cuenta las consultas en la consola.
4. Reemplázala por la proyección y vuelve a contar.
5. Mira con `ToQueryString()` qué SQL genera un `Where` antes y después de un `AsEnumerable()`.

## Errores frecuentes

- **No mirar nunca el SQL.**
- **Un `ToList()` antes del `Where`.**
- **Consultas dentro de un `foreach`**: el N+1.
- **Traer entidades enteras** para mostrar dos columnas.
- **`EnableSensitiveDataLogging` en producción.**
- **`FromSqlRaw` con texto concatenado.**

## Lista de comprobación

- [ ] En desarrollo, ves el SQL de cada consulta.
- [ ] Ninguna consulta se ejecuta dentro de un bucle.
- [ ] Las lecturas proyectan con `Select` o usan `AsNoTracking`.
- [ ] Los filtros van antes de cualquier materialización.
- [ ] El SQL escrito a mano usa `FromSql` con interpolación, nunca texto concatenado.
- [ ] Las migraciones están en el repositorio y se revisan como código.
