---
title: El modelo en estrella en Power BI
description: Tablas de hechos y de dimensiones, relaciones de uno a varios que filtran en una sola dirección, y por qué una tabla plana con todo junto da totales equivocados y medidas lentas.
type: manual
tags: [power bi, modelado, modelo en estrella, relaciones, dimensiones, hechos, guía de estudio]
technologies: [Power BI]
createdAt: 2026-12-05
related: [route/power-bi-de-los-datos-al-informe, manual/powerbi/contexto-de-filtro-en-dax, manual/powerbi/power-query-sin-sorpresas, manual/sql/reporte-mensual-con-variacion]
references: [Microsoft Learn: el esquema de estrella y su importancia para Power BI | https://learn.microsoft.com/es-es/power-bi/guidance/star-schema, Microsoft Learn: relaciones de modelos en Power BI Desktop | https://learn.microsoft.com/es-es/power-bi/transform-model/desktop-relationships-understand, Microsoft Learn: la tabla de fechas | https://learn.microsoft.com/es-es/power-bi/guidance/model-date-tables]
---

> **Guía de estudio.** No sale de un proyecto publicado: está escrita a partir de la documentación oficial de Microsoft, con datos ficticios. Cuando la aplique en un proyecto real, sumará su «Así lo hice yo».

## Problema que resuelve

Casi todos los informes de Power BI empiezan igual: se importa una hoja de Excel con una fila por venta y todas las columnas juntas (fecha, cliente, ciudad del cliente, producto, categoría, precio, cantidad) y se empieza a arrastrar campos. Funciona hasta que no: un total que no cuadra al cruzar dos tablas, una segmentación que no filtra lo que debería, o medidas que tardan segundos en calcularse.

La causa casi nunca está en el DAX. Está en la forma del modelo. Power BI está hecho para un **modelo en estrella**, y la mayoría de los problemas se resuelven antes de escribir una sola medida.

Es el **paso 2** de la ruta [Power BI: de los datos al informe](/rutas/power-bi-de-los-datos-al-informe).

## La idea en una imagen

Un modelo en estrella es **un libro de contabilidad con sus fichas**. El libro tiene una línea por cada movimiento: fecha, quién, qué, cuánto. No repite la dirección del cliente ni la categoría del producto en cada línea: para eso están las fichas, una por cliente y una por producto, y cada línea solo dice «ficha 42». Contar en el libro es rápido, y cambiar una dirección se hace en una sola ficha.

## Hechos y dimensiones

```mindmap
Modelo en estrella
- Tabla de hechos :: lo que pasó
  - una fila por evento
  - claves y números
- Dimensiones :: con qué se describe
  - Cliente, Producto, Fecha
  - una fila por cosa
- Relaciones :: de uno a varios
  - de la dimensión al hecho
  - filtran en una dirección
- Medidas :: lo que se calcula
  - sobre la tabla de hechos
```

En palabras: la tabla de hechos guarda lo que pasó, una fila por evento, con claves y números. Las dimensiones describen con qué se analiza (cliente, producto, fecha), con una fila por cosa. Las relaciones van de uno a varios, de cada dimensión a la tabla de hechos, y filtran en una sola dirección. Las medidas se calculan sobre la tabla de hechos.

| Tabla | Una fila por… | Columnas típicas |
| --- | --- | --- |
| **Ventas** (hechos) | cada línea de venta | `IdFecha`, `IdCliente`, `IdProducto`, `Cantidad`, `Importe` |
| **Cliente** (dimensión) | cada cliente | `IdCliente`, `Nombre`, `Ciudad`, `Segmento` |
| **Producto** (dimensión) | cada producto | `IdProducto`, `Nombre`, `Categoría`, `Marca` |
| **Fecha** (dimensión) | cada día del calendario | `Fecha`, `Año`, `Mes`, `NombreMes`, `Trimestre` |

Dos reglas para saber dónde va una columna:

- **Si es algo por lo que vas a filtrar o agrupar**, va en una dimensión: la ciudad, la categoría, el mes.
- **Si es algo que vas a sumar o contar**, va en la tabla de hechos: la cantidad, el importe.

## Las relaciones: de uno a varios, en una dirección

Cada dimensión se relaciona con la tabla de hechos por su clave: un cliente tiene muchas ventas, cada venta tiene un cliente. Es una relación **de uno a varios** (`1:*`).

La **dirección del filtro cruzado** decide hacia dónde viaja un filtro. En un modelo en estrella es **única**: de la dimensión hacia los hechos. Elegir «Ciudad = Medellín» en `Cliente` filtra las ventas de esos clientes, y de ahí cualquier medida.

```flow
# Un filtro recorre el modelo
Segmentación :: Ciudad = Medellín
Cliente :: quedan los clientes de Medellín
+ Ventas :: quedan sus ventas, y las medidas se recalculan
```

En palabras: elegir una ciudad en una segmentación filtra la dimensión `Cliente`. La relación lleva ese filtro a `Ventas`, que se queda solo con las ventas de esos clientes, y todas las medidas se recalculan con ese subconjunto.

**La dirección doble («Ambas») se usa con cuidado.** Permite que un filtro viaje de los hechos a una dimensión, y suena útil, pero con varias dimensiones crea caminos ambiguos y resultados difíciles de explicar. Si una dimensión necesita filtrarse por otra, casi siempre hay una forma mejor: una medida, o un campo en la dimensión correcta.

## La tabla de fechas, siempre propia

Power BI puede crear jerarquías de fecha automáticas, pero una **tabla de fechas propia** da control: un día por fila, sin huecos, con las columnas que tu informe necesita (año, mes, nombre del mes en español, trimestre, semana). Se marca como tabla de fechas en el modelo y se relaciona con cada columna de fecha de los hechos.

Sin huecos importa: las funciones de inteligencia de tiempo de DAX, como el mismo período del año anterior, cuentan con que el calendario esté completo.

## Por qué una tabla plana falla

Con todo en una sola tabla:

- **Los totales se duplican al cruzar** dos tablas planas que comparten datos sin una dimensión común entre ellas.
- **Las segmentaciones no se hablan** entre informes que vienen de tablas distintas, porque no comparten una dimensión.
- **El modelo pesa más**: la ciudad del cliente se repite en cada venta, y el motor comprime peor columnas de texto largas y repetidas.
- **Las medidas se complican**, porque cada una tiene que esquivar duplicados que el modelo no debería tener.

## Cómo practicarlo

Con datos ficticios, en Power BI Desktop:

1. Arma en Excel una tabla `Ventas` de unas 200 filas con `IdFecha`, `IdCliente`, `IdProducto`, `Cantidad` y `Precio`, y dos tablas pequeñas `Cliente` (20 filas) y `Producto` (15 filas).
2. Crea una tabla de fechas que cubra todo el período de `Ventas`.
3. En la vista de modelo, relaciona cada dimensión con `Ventas`: de uno a varios, dirección única.
4. Oculta las claves (`IdCliente`, `IdProducto`) de la vista de informe: nadie filtra por un número.
5. Crea una medida `Ventas = SUMX(Ventas, Ventas[Cantidad] * Ventas[Precio])` y comprueba que una segmentación por ciudad y otra por categoría la filtran a la vez.

## Errores frecuentes

- **Una sola tabla plana con todo.**
- **Relaciones de varios a varios** sin necesidad: casi siempre falta una dimensión en medio.
- **Dirección doble** «por si acaso».
- **Sin tabla de fechas propia**, o con días faltantes.
- **Columnas numéricas para filtrar** (como un código postal) que Power BI intenta sumar: cámbiales el resumen predeterminado a «No resumir».

## Lista de comprobación

- [ ] Hay una tabla de hechos con claves y números, y una dimensión por cada cosa con la que se analiza.
- [ ] Cada relación es de uno a varios, de la dimensión a los hechos, con dirección única.
- [ ] Hay una tabla de fechas propia, sin huecos, marcada como tal.
- [ ] Las claves están ocultas en la vista de informe.
- [ ] Ninguna relación usa dirección doble sin una razón escrita.
