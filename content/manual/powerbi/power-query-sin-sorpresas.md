---
title: Power Query sin sorpresas: tipos, pasos y plegado de consultas
description: Los pasos aplicados como receta, los tipos de datos con la configuración regional correcta para fechas y montos en español, y el plegado de consultas que decide si el trabajo lo hace la base de datos o tu computador.
type: manual
tags: [power bi, power query, m, etl, tipos de datos, plegado de consultas, guía de estudio]
technologies: [Power BI, Power Query]
createdAt: 2026-12-05
related: [route/power-bi-de-los-datos-al-informe, manual/powerbi/modelo-en-estrella, journal/datos-sucios-el-problema-silencioso, manual/javascript/exportar-csv-para-excel]
references: [Microsoft Learn: qué es Power Query | https://learn.microsoft.com/es-es/power-query/power-query-what-is-power-query, Microsoft Learn: tipos de datos en Power Query | https://learn.microsoft.com/es-es/power-query/data-types, Microsoft Learn: conceptos básicos del plegado de consultas | https://learn.microsoft.com/es-es/power-query/query-folding-basics, Microsoft Learn: indicadores de plegado de pasos | https://learn.microsoft.com/es-es/power-query/step-folding-indicators]
---

> **Guía de estudio.** No sale de un proyecto publicado: está escrita a partir de la documentación oficial de Microsoft, con datos ficticios. Cuando la aplique en un proyecto real, sumará su «Así lo hice yo».

## Problema que resuelve

Los datos casi nunca llegan listos para un modelo. Fechas como texto, montos con punto de miles, encabezados en la segunda fila, columnas que sobran. Power Query los prepara antes de que lleguen a Power BI, y lo hace como una **receta** que se repite cada vez que se actualiza el informe.

Tres cosas deciden si esa receta es confiable: que los tipos estén bien (y en el idioma correcto), que los pasos sigan funcionando cuando cambie el archivo, y que el trabajo pesado lo haga la fuente y no tu equipo.

Es el **paso 1** de la ruta [Power BI: de los datos al informe](/rutas/power-bi-de-los-datos-al-informe).

## La idea en una imagen

Power Query es **una receta escrita, no un plato servido**. No guardas los datos limpios: guardas los pasos para limpiarlos. Cada actualización vuelve a cocinar desde los ingredientes crudos. Si un paso dice «quita la columna Teléfono» y un día el archivo llega sin esa columna, la receta se detiene ahí.

## Los pasos aplicados

```flow
# Una consulta, de la fuente al modelo
Origen :: un archivo, una carpeta o una base de datos
Promover encabezados :: la primera fila pasa a nombres
Quitar columnas :: lo que no se usa, cuanto antes
Tipos :: con la configuración regional correcta
+ Cargar :: una tabla limpia en el modelo
```

En palabras: la consulta parte de un origen (un archivo, una carpeta o una base de datos). Promueve la primera fila a encabezados, quita las columnas que no se usan lo antes posible, fija los tipos de datos con la configuración regional correcta y carga una tabla limpia en el modelo.

Cada paso de la lista **Pasos aplicados** es una línea en el lenguaje M. El **Editor avanzado** muestra la consulta entera:

```powerquery
let
    Origen = Csv.Document(File.Contents("C:\datos\ventas-ficticias.csv"), [Delimiter = ";", Encoding = 65001]),
    Encabezados = Table.PromoteHeaders(Origen, [PromoteAllScalars = true]),
    SinSobrantes = Table.SelectColumns(Encabezados, {"Fecha", "Cliente", "Producto", "Cantidad", "Importe"}),
    ConTipos = Table.TransformColumnTypes(
        SinSobrantes,
        {{"Fecha", type date}, {"Cantidad", Int64.Type}, {"Importe", type number}},
        "es-CO"
    )
in
    ConTipos
```

- **Ponles nombre a los pasos.** «Tipo cambiado 3» no dice nada dentro de seis meses; «ConTipos», sí.
- **`Table.SelectColumns` en vez de quitar columnas.** Elegir las que quieres sigue funcionando si el archivo trae una columna nueva; quitar las que no quieres, por nombre, falla si una desaparece.

## Los tipos, con su configuración regional

Un CSV en español trae `05/12/2026` y `1.234,56`. Con la configuración regional de un equipo en inglés, la fecha se lee como el 12 de mayo, y el punto y la coma del monto se interpretan al revés: el número se lee mal o la conversión falla.

- **Fija los tipos con la configuración regional de los datos**, no la del equipo: el tercer argumento de `Table.TransformColumnTypes` (`"es-CO"`, `"es-ES"`…), o en la interfaz, **Cambiar tipo → Usar configuración regional**.
- **Revisa el paso automático «Tipo cambiado».** Power Query adivina los tipos al importar, con los nombres de las columnas de ese día. Si una columna cambia de nombre, ese paso falla. Es mejor uno propio, al final de la limpieza.
- **Los montos, como número decimal fijo** (`Currency.Type`) si necesitas exactitud en sumas de dinero.

## El plegado de consultas

Con una base de datos de origen, Power Query intenta **plegar** los pasos: traducirlos a una sola consulta en el lenguaje de la fuente (SQL) para que la base de datos haga el trabajo y solo viajen las filas que hacen falta.

```flow
# Con plegado y sin él
Pasos :: filtrar 2026, quitar columnas, agrupar
? ¿Se pueden traducir a SQL?
+ Se pliegan :: la base filtra y agrupa, y llegan pocas filas | ! No se pliegan :: llegan todas las filas y filtra tu equipo
```

En palabras: los pasos (filtrar 2026, quitar columnas, agrupar) se intentan traducir a SQL. Si se pliegan, la base de datos filtra y agrupa, y llegan pocas filas. Si no, llegan todas las filas y tu equipo hace el trabajo, más lento y con más memoria.

- **Los indicadores de plegado** junto a cada paso dicen si se pliega. Con el clic derecho, **Ver consulta nativa** muestra el SQL que se envía.
- **Ordena los pasos**: primero lo que se pliega (filtrar, quitar columnas, agrupar), después lo que no. Un paso que no se pliega corta el plegado de todos los que vienen detrás.
- **Los archivos no pliegan.** Un CSV o un Excel no tienen motor de consultas: todo lo hace Power Query. Ahí importa quitar columnas y filas lo antes posible.

## Cómo practicarlo

1. Arma un CSV ficticio de unas 500 filas, con separador `;`, fechas en formato `dd/mm/aaaa` y montos con coma decimal.
2. Impórtalo y mira qué hizo el paso automático «Tipo cambiado» con las fechas y los montos.
3. Bórralo y fija los tipos tú, con **Usar configuración regional → Español (Colombia)**.
4. Cambia el nombre de una columna en el CSV, actualiza y mira qué paso falla.
5. Abre el **Editor avanzado** y lee la consulta entera.

## Errores frecuentes

- **Confiar en el paso automático de tipos.**
- **Tipos sin configuración regional**, con fechas y montos en español.
- **Quitar columnas por nombre** en vez de elegir las que se quedan.
- **Un paso que no pliega al principio** de una consulta contra una base de datos.
- **Hacer la limpieza en DAX** con columnas calculadas, cuando era trabajo de Power Query.

## Lista de comprobación

- [ ] Cada paso tiene un nombre que dice qué hace.
- [ ] Los tipos están fijados con la configuración regional de los datos.
- [ ] La consulta elige las columnas que necesita, y lo hace pronto.
- [ ] Con una base de datos de origen, los pasos que pliegan van primero, y revisaste la consulta nativa.
- [ ] Cambiar un nombre de columna en la fuente no te toma por sorpresa.
