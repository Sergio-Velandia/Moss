# Changelog

Todos los cambios relevantes de Moss se registran en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/):

- **MAJOR:** cambios que rompen enlaces existentes (rutas o URLs de contenido que dejan de funcionar).
- **MINOR:** una función nueva o un lote de contenido.
- **PATCH:** correcciones y cambios de documentación.

El campo `version` de `package.json` siempre coincide con la última versión publicada en este archivo. Las versiones 1.0.0 a 1.4.0 se reconstruyeron a partir del historial de git.

## [Sin publicar]

### Cambiado
- Ficha del **hub de sergio-velandia.dev** actualizada a la v0.4.0: la portada se construye mientras bajas, con doce cursores con nombre de nodo de n8n que arrastran cuadros de selección, el color propio de cada proyecto y ninguna librería.

## [1.21.0] - 2026-12-05

**Una tanda nueva: Power BI, C# y .NET, y un enjambre.** Las nueve guías de esta tanda son **guías de estudio**: salen de la documentación oficial de Microsoft, con datos ficticios, y lo dicen arriba, porque todavía no vienen de un proyecto publicado.

### Añadido
- Categoría **Power BI** en el Manual: el modelo en estrella, el contexto de filtro en DAX (y el porcentaje del total bien hecho) y Power Query sin sorpresas (tipos con su configuración regional, pasos que no se rompen y plegado de consultas).
- Categoría **C#**: tipos y null (referencias que aceptan null, `?.`, `??`, `!` y `record`), LINQ sin misterio (ejecución diferida y el doble recorrido) y async y await (esperar una por una o todas a la vez, y cancelar).
- Categoría **.NET**: una API mínima con ASP.NET Core que valida y responde bien, configuración y secretos (user-secrets, variables de entorno y opciones validadas al arrancar) y Entity Framework Core con cuidado (ver el SQL, el N+1 y `FromSql` sin inyección). Las versiones de .NET están fechadas: .NET 10 LTS y .NET 11 STS, revisado el 5 de diciembre de 2026.
- Tres rutas de estudio: **Power BI: de los datos al informe**, **C# desde los tipos** y **.NET: una API de verdad**.
- Cuatro piezas en el Laboratorio:
  - **El contexto de filtro, celda por celda**, una matriz con ventas ficticias que muestra los filtros de cada celda.
  - **LINQ paso a paso**, que recorre una consulta con generadores de JavaScript, que tienen la misma ejecución diferida.
  - **Una por una o todas a la vez**, la línea de tiempo de `await` frente a `Task.WhenAll`.
  - **Un enjambre que construye la interfaz**, cinco cursores que arman una página en paralelo, en la categoría Movimiento.
- Artículo de la Bitácora **«De una referencia a una pieza»**: lo que tenía la referencia del enjambre, qué reglas del movimiento rompía y cómo quedó la pieza.
- Resaltado de código para C#, DAX y Power Query, cargado solo cuando una guía lo usa.

### Cambiado
- `ROADMAP.md` anota quitar el aviso de guía de estudio cuando una guía se aplique en un proyecto, revisar las versiones de .NET con la próxima, y las cifras actuales del chunk de contenido, que superó el aviso de 500 kB de Vite.

## [1.20.0] - 2026-11-18

**Ruta nueva: Movimiento web.** La sección que faltaba, y la que más alimenta al Laboratorio: cada concepto sale como pieza en vivo, no solo como texto.

### Añadido
- Categoría **Movimiento** en el Manual, con cinco guías:
  - **Las reglas del movimiento que no se negocian**: solo `transform` y `opacity`, movimiento reducido que no significa «sin animación», nada que dependa de que la animación ocurra, y duraciones y curvas.
  - **Animar con el scroll sin JavaScript**: `animation-timeline` con `scroll()` y `view()`, Baseline desde el 27 de octubre de 2026 (revisado el 18 de noviembre), y sus tres trampas.
  - **Dirección de secuencia**: la hoja de tiempos, los cuatro actos, la matemática del escalonado y mover el contenedor. Analiza la pantalla de entrada de Moss con su propia hoja.
  - **Una nube de puntos dirigida por el scroll**: la receta del hub, con varias posiciones por punto, Fibonacci, un solo bucle y el scroll fuera de él.
  - **Que no se caiga en un móvil flojo**: las tres capas, la relación de píxeles con tope, bajar la calidad sin oscilar y pausar lo que no se ve.
- Categoría **Movimiento** en el Laboratorio, con cinco piezas, todas con botón para repetir y respetando el movimiento reducido: revelado al entrar con `view()`, barra de progreso con `scroll()` (con el interruptor que reproduce la trampa de `overflow: hidden`), revelado por máscara con `clip-path`, escalonado por onda y una secuencia de apertura cuyos retrasos salen de su hoja de tiempos.
- Ruta **«Movimiento web: de las reglas a una escena dirigida por el scroll»** (nivel intermedio): las cinco guías intercaladas con sus piezas.

### Corregido
- Un bloque de código con scroll (una línea larga en móvil, o el bloque contraído) no se podía desplazar con el teclado. Ahora se puede enfocar, con nombre, solo cuando de verdad tiene scroll.

### Cambiado
- `ROADMAP.md` anota probar las piezas en Firefox y Safari, las piezas que puede tener la ruta de Firebase y ajustar la pantalla de entrada según su hoja de tiempos.

## [1.19.0] - 2026-11-18

**Ruta nueva: Firebase sin backend.** El Manual no tenía ninguna guía de Firebase, y es lo más difícil que construí. Todo sale del código de Moss Taste, en el plan gratuito.

### Añadido
- Categoría **Firebase** en el Manual, con cinco guías:
  - **Cuentas con Firebase Authentication: correo y Google**: los errores traducidos al español, recuperar la contraseña sin revelar quién tiene cuenta, la configuración que no es un secreto, y el caso que nadie cuenta: existir en Authentication no es estar registrado.
  - **Reglas de Firestore que de verdad protegen**: mínimo privilegio, tipo y tamaño de cada campo, fechas del servidor, listas sin ciclos, y por qué cada `exists()` y `get()` cuesta una lectura.
  - **Topes cuando las reglas no saben contar**: el contador que solo sube o baja de a 1, en la misma escritura que crea o borra el documento.
  - **Probar las reglas, y probar las pruebas**: el emulador, `@firebase/rules-unit-testing`, la prueba de control y debilitar una regla a propósito para ver que alguna prueba falla.
  - **Lo que el panel sí ve**: por qué «solo tú lo ves» sería falso y qué declarar en la política.
- Ruta **«Firebase sin backend: cuentas, reglas y datos de verdad»** (nivel avanzado): las cinco guías, la fase legal y el artículo de Moss Taste.

### Cambiado
- La ficha de Moss Taste enlaza la ruta.
- `ROADMAP.md` anota el ejercicio de debilitar las reglas de Moss Taste, con un hueco probable: ninguna prueba de las notas envía una fecha inventada.

## [1.18.0] - 2026-11-18

**La Bitácora mira a Moss Nexus.** De 16 entradas, nueve contaban cómo se construyó Moss. Llegan cinco sobre lo que enseñaron las plantillas de Nexus, cada una con el síntoma primero, el flujo antes y después, las dos formas de arreglarlo, cómo se probó y lo que no se probó.

### Añadido
- **«Registrar primero, avisar después»**: en cuatro plantillas, un aviso que fallaba detenía el flujo antes de dejar el registro. El orden nuevo y la prueba que impide volver atrás.
- **«Mi filtro era correcto y estaba mal»**: el filtro de facturas subía logos a Drive, y quitar las imágenes habría perdido las facturas que llegan como captura.
- **«Las credenciales que caducan solas»**: los siete días del modo de prueba de Google, un fallo que ninguna prueba de una tarde encuentra.
- **«El flujo de errores que no se disparaba»**: las ejecuciones manuales no disparan el flujo de errores, y probarlo bien exige un flujo que falle a propósito.
- **«No te cases con un modelo»**: el alias «latest» y el sub-nodo intercambiable, y por qué con la versión de n8n se decide lo contrario.
- **Imagen propia para compartir** cada entrada: los campos `image` e `imageAlt` del frontmatter cambian `og:image`, `twitter:image` y `og:image:alt` de su página. Las cinco tarjetas salen de `scripts/og-bitacora.html`, y las pruebas exigen un PNG de 1200×630 con texto alternativo.

### Cambiado
- `ROADMAP.md` anota el enlace de vuelta desde cada plantilla de Nexus a su entrada, y rehacer `og.png`, que quedó con cifras viejas.

## [1.17.0] - 2026-11-18

**El jardín al día.** Antes de plantar contenido nuevo, lo que ya hay vuelve a ser cierto.

### Añadido
- Ficha del **hub de sergio-velandia.dev** en Proyectos (v0.2.0, en desarrollo): sus tres capas (HTML base, el gesto CSS y la escena 3D opcional), por qué la puerta del dominio no tiene framework ni compilación y qué pasa si three.js no carga. Con su identidad: el oro y grafito del portafolio, esquinas rectas y su favicon como marca.
- **Redirecciones para guías retiradas**, desde un solo mapa (`src/data/redirects.ts`): el build crea en la URL vieja una página que lleva a la nueva, con `noindex`, `canonical` y el `#ancla` intacto, y la deja fuera del sitemap; la app redirige si se llega navegando, y el progreso guardado de las rutas pasa al id nuevo.

### Cambiado
- «Webhook básico en n8n» se une a **«Entender webhooks y triggers en n8n»**, que ahora empieza por el primer webhook: los cuatro pasos para crearlo, la prueba con `curl`, las opciones de *Respond* y los 404 de cada URL. Su dirección lleva a la guía nueva, y la ruta de n8n pasa a 14 lecturas.
- «Dominio propio para GitHub Pages con Cloudflare DNS» deja el correo a su guía, «Correo con tu dominio», que es el paso siguiente de la ruta, en lugar de repetirla en resumen. Ninguna URL cambia.

### Corregido
- Las fichas de Proyectos decían versiones viejas: Moss Nexus pasa a la **v1.2.0** (con Primeros pasos), Moss Taste a la **v1.1.1** y el portafolio a la **v1.2.3**. La del portafolio decía que no tenía pruebas ni fase legal, y las tiene desde su v1.1.0.
- El índice de Proyectos decía que todos se publicaron igual; con el hub, que no tiene build, lo que comparten es el dominio y GitHub Pages.
- «Mantener vivo un proyecto» daba la 1.0.1 como último cambio del portafolio; ahora cuenta que publicó dos MINOR estando en mantenimiento.
- `ROADMAP.md`: tacha lo que el portafolio ya hizo y anota lo pendiente en los proyectos hermanos.

## [1.16.2] - 2026-11-05

### Cambiado
- La instalación de n8n ahora tiene una sola fuente de verdad: [Primeros pasos de Moss Nexus](https://sergio-velandia.dev/Moss-Nexus/primeros-pasos/). La guía `instalar-n8n` conserva su URL, pasa a llamarse «Elegir dónde correr n8n: Cloud, Docker o npm» y se queda con el porqué: qué camino elegir y por qué importan la versión fija, el volumen, la zona horaria y la clave de cifrado. Salen los comandos de instalación, la comprobación, el día a día y sus errores frecuentes, y entra un aviso para quien instaló con la versión anterior, porque Docker Compose crea otro volumen.
- Las guías de OAuth2 de Google y de Slack enlazan a Primeros pasos en lugar de repetir un `docker run` sin versión. La de webhooks explica cómo agregar `WEBHOOK_URL` al `docker-compose.yml`. La ruta «n8n, de cero a producción» cuenta que la instalación se hace en Moss Nexus.

## [1.16.1] - 2026-11-05

### Cambiado
- El **README** pasa a decir solo lo que no está en otro lugar: los listados de contenido, las rutas y las explicaciones que ya cuentan el sitio, el CHANGELOG y el ROADMAP salen, y quedan sus enlaces. Los comandos suben justo después de las secciones, y «Cómo añadir contenido» se pliega por temas.

### Corregido
- README: la versión de Node.js (Vitest y `jsdom` exigen 22.13 o superior), el ejemplo de demo con una categoría que las pruebas rechazaban, los ids de `related` que faltaban (`route/` y `project/`) y la frase que decía que las rutas internas responden 404.
- La guía «Que se vea bien al compartirlo», la de «Un README que se lee», la de «Mantener vivo un proyecto» y la ficha de Moss daban por pendientes los metadatos de Moss, su `robots.txt` o la imagen de Moss Nexus, que ya existen.
- `ROADMAP.md`: el `robots.txt` del dominio ya responde y señala los tres sitemaps.

## [1.16.0] - 2026-11-05

### Añadido
- Ficha de **Moss Taste** en Proyectos (v1.1.0, estable): arquitectura, flujo de datos, decisiones, lecciones y roadmap, con su identidad en berenjena sobre su fondo claro.
- Artículo de la Bitácora **«Un recetario que nunca asume cero»**: construir Moss Taste enseñó que lo difícil no era la cuenta, sino decir con honestidad lo que el número no sabe.

### Cambiado
- Inicio y Proyectos hablan de «mis proyectos» en lugar de nombrar cada uno.

## [1.15.0] - 2026-11-05

### Añadido
- **Pantalla de entrada** de 2,6 s, de la misma familia que la de Moss Taste: los granos se juntan en el brote de Moss, el nombre se condensa de la neblina y todo se difumina. Aparece solo al llegar de afuera; no al recargar, al navegar dentro del sitio, con movimiento reducido ni si la dirección trae `#sección`. Un toque o una tecla la saltan, el lema sigue el idioma y no guarda nada en el navegador.
- `jsdom`, solo para las pruebas.

### Corregido
- Al cargar, la app reemplazaba la descripción propia de cada página por una general, y los buscadores que ejecutan JavaScript podían quedarse con esa. Ahora cada página conserva la suya.

## [1.14.0] - 2026-10-22

**Cierre de ciclo.** Moss queda estable y listo para crecer solo con contenido nuevo. Lo que trajeron estas semanas, desde la v1.9.0:

- **Dominio propio** (v1.9.7): Moss, Moss Nexus y el portafolio en `sergio-velandia.dev`, con correo `contacto@` y una prueba que impide volver a las URLs de `github.io`.
- **Rutas de aprendizaje** (v1.9.0 a esta versión): cinco rutas, entre ellas «Del repo a producción» con 8 guías nuevas (v1.12.0) y ahora «CSS y Tailwind».
- **Laboratorio Tailwind** (v1.10.0): el primer lote de Piezas Tailwind (botones, tarjetas y chips) con notas de accesibilidad y uso real.
- **Guías de n8n** probadas con Moss Nexus: instalar n8n, OAuth2 de Google, Slack y manejo de errores para n8n 2.x.
- **Formulario de contacto** (v1.13.0): «Propón una idea» y «Habla conmigo», con EmailJS y la fase legal actualizada.
- **Moss Nexus v1.0.0**: estable, con 9 plantillas probadas que la ruta de n8n enlaza.
- **Revisión del sitio** (v1.12.1 a v1.12.9 y esta versión): miniaturas, categorías, Inicio, Manual agrupado, Herbario más ligero, páginas que responden 200 y metadatos para compartir.

Lo que falta está en `ROADMAP.md`.

### Añadido
- Ruta **CSS y Tailwind, de las bases a interfaces reales** (nivel inicial): 9 pasos con lo que ya existe (la guía de capas y tokens, los 3 retos, las piezas y demos del Laboratorio y tres artículos), y las 8 guías que faltan marcadas «Próximamente» con lo que cubrirá cada una. Es ruta hermana de «Frontend con React y Tailwind».
- `ROADMAP.md`, con los pendientes ordenados: metadatos para compartir, guías anunciadas en las rutas, lotes del Laboratorio, rendimiento y tareas de los proyectos hermanos.
- Enlace a la licencia MIT en el pie, y el campo `license` en `package.json`.
- El Laboratorio anuncia qué lotes de Piezas Tailwind vienen después.
- **Metadatos para compartir y buscadores:** `canonical`, Open Graph y Twitter Card con el dominio del sitio, una imagen de vista previa propia de 1200×630 y `sitemap.xml` con todas las páginas. Cada página generada lleva su propia URL canónica, su título y su descripción.

### Cambiado
- Proyectos usa los mismos estados que el ECOSISTEMA: en desarrollo, estable, en mantenimiento y pausado. Moss y Moss Nexus pasan a **estable**; el portafolio sigue en mantenimiento.
- La ficha de Moss Nexus pasa a la **v1.0.0**: 13 plantillas, 9 con el sello «Probado» y 4 «Sin probar», y suma lo que enseñaron las pruebas (registrar antes de avisar, casos trampa, el trigger de Gmail y la IA intercambiable).
- La ruta de n8n suma la guía de Slack como paso 7, la paginación de APIs y dos artículos (el webhook que llega dos veces y la migración de scripts a n8n), y enlaza las **9 plantillas probadas** de Moss Nexus, cada una con los pasos que necesita.
- Cada pieza suelta está ahora en la ruta que le corresponde: fetch y debounce en Frontend, el artículo del reporte en Datos y dos artículos en Del repo a producción. Quedan como independientes las que hablan de Moss en sí.
- La privacidad dice que los mensajes del formulario llegan por EmailJS y a qué correo escribir para consultar, corregir o borrar tus datos. Fecha de actualización: 22 de octubre de 2026.

### Corregido
- Manual, Laboratorio, Bitácora, Herbario y las páginas legales respondían 404 en GitHub Pages (se veían gracias a `404.html`, pero los buscadores no las indexaban). Ahora el build crea una página por ruta, con su título y su descripción, y todas responden 200.

## [1.13.0] - 2026-10-21

### Añadido
- Sección **Propón una idea** (`/propon-una-idea`), con dos formularios en pestañas: «Propón una idea» (una guía, una ruta, un experimento, un flujo de n8n u otra cosa, con la opción de publicar la idea en Moss sin datos personales) y «Habla conmigo» (`?formulario=habla-conmigo`). Envían un correo por la API REST de EmailJS, sin dependencias nuevas y con la misma plantilla que Moss Nexus; el asunto empieza por `[Moss]`. Si se elige «Un flujo de n8n», enlaza el formulario de Moss Nexus.
- Interfaz en español e inglés, pestañas con el patrón ARIA (flechas del teclado), errores junto a cada campo, foco en el primer error, estados anunciados, campo trampa contra bots y una espera de 60 segundos entre dos envíos de la misma visita.
- Enlace a la sección en el menú (escritorio y móvil), en el pie de página y en los textos legales donde se invita a escribir.

### Cambiado
- Privacidad, protección de datos y términos incluyen los formularios: qué datos se piden, para qué, que viajan por EmailJS (con servidores que pueden estar fuera de Colombia), cuánto se guardan, los plazos de respuesta de la Ley 1581 de 2012 y una cláusula nueva, «Propuestas y mensajes». Fecha de actualización: 20 de octubre de 2026.

### Corregido
- La fecha de la versión 1.12.9 en este CHANGELOG (se publicó el 19 de octubre de 2026, no el 18).

## [1.12.9] - 2026-10-19

### Cambiado
- La guía «Orquestación y manejo de errores en n8n» se actualiza para n8n 2.x a partir de una prueba real en 2.43.5. El flujo de alertas con Error Trigger **no necesita publicarse** (como dice la documentación oficial), pero el flujo vigilado **sí**, y probar con «Execute» no dispara alertas. Suma la ruta exacta del ajuste (⋯ → Settings → Error Workflow), la marca «[crítico]» en el nombre de los flujos importantes, cómo probar sin esperar un fallo real (y despublicar el flujo de prueba), las alertas por Slack y Gmail, un registro en Google Sheets que nunca apaga los avisos y una sección de limitaciones. Enlaza las guías de Slack y de OAuth2 de Google y conserva su URL y sus encabezados.

### Corregido
- Abrir un enlace con `#sección` (por ejemplo, desde Moss Nexus) ahora baja hasta esa sección. Antes la página se quedaba arriba, porque el contenido se dibuja después de cargar.

## [1.12.8] - 2026-10-18

### Cambiado
- El Herbario, sin búsqueda ni filtros, muestra los cuatro elementos más recientes de cada sección y un botón «Ver los N de…» que filtra por esa sección, en lugar de volcar los 70 elementos del jardín. La página pasa de unos 7000 a unos 2900 píxeles de alto en escritorio. Con una búsqueda, un tipo o una tecnología, se sigue mostrando todo lo que coincide.

## [1.12.7] - 2026-10-18

### Añadido
- Artículo de la Bitácora «Lo que encontré al revisar mi propio jardín»: escribir la ruta de publicación obligó a revisar Moss con los mismos criterios, y aparecieron datos caducados en Proyectos, un `capitalize` de CSS que escondía errores (y una guía que dejó de abrir al quitarlo), una prueba de guarda que atrapó a su autor y lo que solo se ve desde fuera.

## [1.12.6] - 2026-10-18

### Cambiado
- El Laboratorio pasa de 11 categorías, varias con una sola demo, a cinco: **Piezas Tailwind**, **Retos Tailwind**, **Interfaz** (botones, acordeón, animaciones, skeleton y tarjeta tilt), **Automatización** y **Datos** (CSV y factura). Una prueba impide que vuelva a haber categorías de una sola demo.
- La categoría «Despliegue» del Manual se muestra como **Publicar y mantener**, porque ahí viven también el README, la fase legal y el mantenimiento. La carpeta y las URLs de sus guías no cambian.

## [1.12.5] - 2026-10-18

### Cambiado
- El Manual agrupa las guías por categoría, con un encabezado y el número de guías de cada una, en lugar de una sola lista de 32 tarjetas ordenada por fecha. El filtro por categoría sigue funcionando igual.
- Cada tarjeta muestra el tiempo de lectura y, si la guía forma parte de una ruta, cuál. La fecha solo aparece cuando la guía se actualizó después de publicarse.
- Una línea bajo la introducción lleva a las Rutas para quien no sabe por dónde empezar.

## [1.12.4] - 2026-10-18

### Cambiado
- Inicio presenta también **Rutas** (la primera, como puerta de entrada para quien no sabe por dónde empezar) y **Proyectos**, que no aparecían. Con seis secciones y siete elementos en «Recién plantado», las dos columnas del escritorio quedan parejas.
- «El ritmo de crecimiento» se cuenta por semanas mientras el jardín tenga menos de tres meses: por meses era una sola barra. Al llegar al tercer mes vuelve solo a contar por meses. La tabla de datos y el resumen cambian de «mes» a «semana» con él.

## [1.12.3] - 2026-10-18

### Corregido
- Las fichas de Proyectos ya no muestran versiones caducadas: Moss Nexus pasa a v0.7.5 y el portafolio a v1.0.1, con estado «En mantenimiento». La ficha de Moss toma su versión de `package.json` en el build (`version: auto`), así que no vuelve a quedarse atrás.
- El contenido de las fichas también se puso al día: cuatro de las 14 plantillas de Nexus ya tienen el sello «Probado», el portafolio ya tiene CHANGELOG y tag, y el Roadmap de Moss deja de pedir categorías que ya existen. La fecha de revisión pasa al 18 de octubre de 2026.

### Añadido
- La página de Proyectos y las tres fichas enlazan la ruta «Del repo a producción», que cuenta cómo se publicaron.

## [1.12.2] - 2026-10-18

### Corregido
- Las categorías del Manual se muestran con su nombre real (APIs, CSS, JavaScript, n8n, SQL…) en los filtros, las tarjetas, cada guía, el Herbario y «Recién plantado» de Inicio. Antes salían del nombre de la carpeta con mayúscula inicial forzada por CSS («Apis», «Css», «N8n»), y en Inicio, en minúscula. El filtro «Todas» también empieza con mayúscula.
- Las URLs no cambian: la carpeta sigue en la dirección y una prueba comprueba que cada guía se encuentra a partir de su URL, y otra que toda carpeta nueva tenga su nombre escrito a mano.

## [1.12.1] - 2026-10-18

### Corregido
- Las miniaturas del Laboratorio ya no aplastan las demos que se adaptan al ancho (tarjetas, factura, simulador de n8n, generador de payloads): la demo se pinta a un ancho de escritorio y se reduce entera, y si es más alta que la caja se alinea arriba en lugar de cortarse.
- El simulador de flujo n8n decide sus dos columnas por el ancho de su caja (container queries de Tailwind 4) y no por el de la ventana.

## [1.12.0] - 2026-10-18

### Añadido
- Ocho guías nuevas del Manual que completan la ruta «Del repo a producción». Cada una abre con el porqué, lo explica con una imagen sencilla, muestra «Así lo hice yo» con commits, archivos y páginas reales de Moss, Moss Nexus y el portafolio, y termina con una lista de comprobación:
  - **Git con intención** (categoría nueva **Git**): commits convencionales, cuándo dividir un cambio y ramas cortas.
  - **Un README que se lee**: qué va arriba y el antes y el después del README del portafolio.
  - **Correo con tu dominio**: Email Routing, registros MX y SPF, una regla por dirección, catch-all apagado y recibir frente a enviar.
  - **Migrar a un dominio nuevo sin romper nada**: inventario, qué no cambiar, prueba de guarda y servicios con lista de dominios permitidos.
  - **La fase legal en un proyecto personal**: auditoría, privacidad, términos, licencia y la Ley 1581 de 2012, sin asesoría jurídica.
  - **Que se vea bien al compartirlo**: Open Graph, canonical, sitemap y robots.txt en una subruta, con el estado real (y lo que falta) de los tres proyectos.
  - **Mantener vivo un proyecto publicado**: revisión mensual, renovación del dominio y cuándo pasar a mantenimiento.
  - **Proyecto final: publica tu propio sitio de principio a fin**, con un criterio de «terminado» en cada paso.

### Cambiado
- La ruta «Del repo a producción» ya no tiene pasos «Próximamente»: pasa de 6 a 13 lecturas. La ficha de Moss sale de la lista y queda enlazada desde el proyecto final.
- La guía de dominio propio enlaza a la nueva guía de correo.

## [1.11.0] - 2026-10-18

### Cambiado
- La ruta «Publicar y mantener un sitio» pasa a ser **«Del repo a producción: publicar y mantener un proyecto web»** y conserva su URL (`/rutas/publicar-y-mantener-un-sitio`). Ahora presenta un recorrido de 11 pasos y un proyecto final, desde Git y versiones hasta dominio propio, correo, fase legal y mantenimiento, con la evidencia real de Moss, Moss Nexus y el portafolio. Suma la guía de dominio propio como paso; los pasos que aún no tienen guía aparecen como «Próximamente» y se irán añadiendo uno por uno.

## [1.10.0] - 2026-10-18

### Añadido
- Colección **Piezas Tailwind** en el Laboratorio, primer lote: componentes que ya uso en Moss y Moss Nexus, en versión limpia para copiar, con sus variantes en vivo y en los dos temas.
  - **Botones:** primario, secundario, fantasma, deshabilitado y cargando. La carga usa `aria-disabled` para no perder el foco del teclado y anuncia el resultado en una región `status`.
  - **Tarjetas enlazadas:** la de contenido de Moss, la que cambia de identidad con una variable con alcance y la de Moss Nexus con brillo que sigue al puntero (solo con ratón).
  - **Chips, etiquetas e insignias:** chips de filtro con `aria-pressed`, etiquetas, chip con contador e insignias «Probado» y «Ejemplo».
- Las entradas del Laboratorio pueden traer **Notas** (accesibilidad y movimiento), **Dónde lo uso** (enlaces a las apps reales) y **Relacionado** (manuales, artículos y demos), con pruebas que comprueban que esos enlaces existen. El chip que se puede quitar (×) queda pendiente: todavía no lo uso en ninguna app.

## [1.9.8] - 2026-10-16

### Añadido
- Guía del Manual «Dominio propio para GitHub Pages con Cloudflare DNS y correo»: el orden correcto (verificar antes de apuntar el DNS), la verificación del dominio desde el perfil de GitHub, el dominio en el repositorio raíz que heredan todos los proyectos, los registros A y CNAME en «DNS only», HTTPS obligatorio en `.dev`, Email Routing para `contacto@` y `contact@`, qué cambia (y qué no) en cada proyecto y los errores frecuentes. Sigue la configuración real de `sergio-velandia.dev`, sin códigos de verificación ni datos privados.

## [1.9.7] - 2026-10-16

### Cambiado
- El sitio y sus proyectos hermanos se enlazan con el dominio propio `sergio-velandia.dev`: Moss en `/Moss/`, Moss Nexus en `/Moss-Nexus/` y el portafolio en `/mi-portafolio/`. Afecta al pie de página, la invitación a Nexus, las fichas de Proyectos, la ruta de n8n y las guías que enlazan plantillas. Las direcciones antiguas de `github.io` siguen redirigiendo.
- El correo de contacto de las páginas legales pasa a ser `contacto@sergio-velandia.dev` (fecha de actualización: 16/10/2026).
- El README usa el dominio y el correo nuevos, explica por qué el `base` de Vite sigue siendo `/Moss/` y anota como fase futura los metadatos para compartir y buscadores.

### Añadido
- Prueba de guarda: falla si vuelve a aparecer una URL de `sergio-velandia.github.io` en el código o el contenido.

## [1.9.6] - 2026-10-16

### Añadido
- Guía del Manual «Instalar n8n en tu equipo con Docker o empezar en n8n Cloud»: cómo elegir entre n8n Cloud, Docker y npm (obsoleto desde n8n 3.0), la instalación con Docker Desktop paso a paso con volumen y zona horaria, el comando para Bash y para PowerShell, la cuenta de propietario, una prueba de que la hora y el volumen funcionan, cómo encender, apagar y actualizar, y los errores frecuentes.

### Cambiado
- La ruta «n8n, de cero a producción» empieza con la guía de instalación como paso 1 y pasa a 11 pasos.
- Las guías de OAuth2 de Google y de Slack enlazan la guía de instalación en «Antes de empezar».

## [1.9.5] - 2026-10-16

### Cambiado
- La ruta «n8n, de cero a producción» suma la sección «Practica con dos flujos fáciles»: después del paso 5, la guía de OAuth2 de Google, invita a probar las plantillas «Agenda del día por correo» y «Reporte diario de ventas» de Moss Nexus, con un diagrama del paso a tu primer flujo real.
- La guía de OAuth2 de Google cubre también la plantilla «Reporte diario de ventas»: columna propia en las tablas de APIs y credenciales, cómo probarla, y la sección nueva «Pruébalo con un flujo fácil» con las dos plantillas de nivel fácil.
- Se completan en este archivo los enlaces de comparación de las versiones 1.9.3 y 1.9.4.

### Corregido
- El índice «En esta página» de las guías y los proyectos ya no queda cortado en pantallas bajas: en escritorio tiene su propio scroll, marca la sección que estás leyendo y la mantiene a la vista mientras bajas.

## [1.9.4] - 2026-10-15

### Añadido
- Guía del Manual «Conectar Slack a n8n con un bot (token xoxb)»: la app de Slack creada desde un manifiesto con solo `chat:write` y `channels:read`, su instalación, la credencial **Slack API** de n8n, la invitación del bot al canal, la seguridad del token y los errores frecuentes (`not_in_channel`, `channel_not_found`, `invalid_auth`, `missing_scope`). Nace de la prueba de la plantilla «Leads del formulario web a Google Sheets con aviso en Slack» de Moss Nexus y sirve para el resto de plantillas de Nexus que usan Slack.

## [1.9.3] - 2026-10-15

### Cambiado
- La guía del Manual de OAuth2 de Google para n8n pasa a llamarse «Conectar Gmail, Google Calendar, Google Drive y Google Sheets a n8n con OAuth2» y cubre también la plantilla «Facturas de proveedores de Gmail a Google Drive con registro» de Moss Nexus: las APIs de Drive y Sheets, sus credenciales y permisos, una sección nueva «Preparar Gmail, Drive y Sheets para las facturas» (etiqueta y filtro de Gmail, carpeta de Drive y hoja de registro), y cuatro errores frecuentes nuevos. Conserva la URL y el ancla `#lista-de-comprobación`.

## [1.9.2] - 2026-10-15

### Añadido
- Guía del Manual «Conectar Gmail y Google Calendar a n8n con OAuth2»: el cliente OAuth de Google Cloud Console paso a paso, con n8n en Docker y en n8n Cloud, la caducidad de siete días del modo *Testing* y los errores frecuentes. Nace de la prueba de la plantilla «Agenda del día por correo» de Moss Nexus.

### Cambiado
- La ruta «n8n, de cero a producción» suma la guía de OAuth2 como paso 5 y pasa a 10 pasos.

## [1.9.1] - 2026-10-14

### Añadido
- Artículo de la Bitácora «Rutas con lo que ya existe»: la decisión de armar las rutas de aprendizaje ordenando el contenido que ya tenía Moss, en lugar de escribir material nuevo, con lo que se gana y lo que se pierde.

## [1.9.0] - 2026-10-14

Rutas de aprendizaje.

### Añadido
- Sección **Rutas** (`/rutas`): recorridos ordenados que juntan guías, demos, retos y artículos de un tema. Cuatro rutas: n8n de cero a producción, Frontend con React y Tailwind, Datos y reportes con SQL, y Publicar y mantener un sitio.
- Cada ruta muestra sus pasos como un recorrido, con tipo y tiempo estimado, una barra de progreso, «Continuar» y «Reiniciar progreso». El progreso se guarda solo en el navegador.
- En cada guía, demo o artículo que forma parte de una ruta, un aviso con el paso actual, el anterior, el siguiente y un botón para marcarlo como hecho.
- La ruta de n8n cierra con una invitación a Moss Nexus en su propio estilo.
- Las rutas aparecen en el Herbario (`?tipo=route`) y responden con código 200 en GitHub Pages.
- Tipo de contenido `content/routes/*.md` validado por `validateRoute`, y una prueba que exige que cada clave guardada en el navegador esté descrita en la política de privacidad.

### Cambiado
- «Rutas» en la navegación, justo después de «Inicio».

### Corregido
- La política de privacidad no mencionaba el idioma guardado (`moss-lang`) desde la v1.3.0. Ahora describe las tres claves: tema, idioma y progreso de las rutas.

## [1.8.0] - 2026-10-13

Contenido sobre lo construido en Moss, retos de Tailwind e imágenes.

### Añadido
- Imágenes en el Markdown: viven en `content/images/`, se citan como `/imagenes/<archivo>-<ancho>x<alto>.webp` y se dibujan como `<figure>` con dimensiones, carga diferida y pie opcional. Las pruebas exigen que existan, tengan texto alternativo y que ninguna quede sin usar.
- 3 retos del Laboratorio (categoría «Retos Tailwind»), cada uno con un error real y su interruptor «Sin arreglo / Con arreglo»: la tarjeta que rompe la cuadrícula, la cabecera que no cabe (container queries) y una tarjeta con tres identidades (variables CSS).
- 4 guías del Manual: interfaz bilingüe sin librerías, una SPA en GitHub Pages sin 404, capas CSS y tokens en Tailwind 4, y verificar la interfaz con capturas reales. Categorías nuevas: CSS y Despliegue.
- 3 artículos de la Bitácora: «Lo que encontraron las capturas», «Versionar después» y «Documentar proyectos sin repetir el README».
- 4 capturas reales en WebP que ilustran guías y artículos.

## [1.7.0] - 2026-10-12

Identidad visual de cada proyecto.

### Añadido
- Las tarjetas de `/proyectos` muestran la marca y la paleta de cada proyecto: Moss (salvia), Moss Nexus (musgo y coral) y el portafolio (grafito con acento dorado, oscuro en ambos temas). Al pasar el cursor o enfocarlas con el teclado, tiñen el borde, encienden un resplandor de su color y su botón de acción reacciona, sin levantar la tarjeta.
- Los botones «Ver el sitio» y «Ver el repositorio» de la ficha usan el estilo de botón de cada proyecto.
- Tipografías de cada identidad, cargadas solo en las páginas de Proyectos: Inter para Moss Nexus, y Syne con DM Sans para el portafolio. El resto de Moss conserva la suya.
- Campo `theme` (`moss`, `nexus` o `portafolio`) en el frontmatter de los proyectos, validado por `validateProject`.

### Corregido
- El color del foco del teclado en la página de Nexus: la regla global le ganaba y se veía salvia en vez de coral.
- El favicon respondía 404 en producción: `index.html` apuntaba a `favicon.svg`, pero el archivo está en `public/images/`.

## [1.6.1] - 2026-10-12

### Cambiado
- Página del portafolio en Proyectos: confirmado por el autor que las credenciales de EmailJS están restringidas al dominio del sitio, y la razón de separar el proveedor de idioma ahora cita la regla `react-refresh` de su linter.

### Corregido
- Una prueba de la plantilla de proyectos fallaba en Windows cuando Git entregaba los `.md` con finales de línea CRLF.

## [1.6.0] - 2026-10-12

Proyectos: arquitectura, flujos y decisiones de Moss, Moss Nexus y el portafolio.

### Añadido
- Sección **Proyectos** (`/proyectos`): índice con una tarjeta por proyecto (nombre, frase, estado, versión y tecnologías) y una página por proyecto para Moss, Moss Nexus y el portafolio, con ficha, arquitectura, flujo de datos, decisiones con la alternativa descartada, lecciones y roadmap.
- Tipo de contenido `content/projects/*.md` con los campos `status`, `version`, `reviewedAt`, `repo` y `site`, validados por `validateProject`.
- Cada página muestra «Documentado en vX.Y.Z» y «Última revisión»; las pruebas fallan si falta alguno, si las secciones no siguen la plantilla o si hay menos de cuatro decisiones.
- Los proyectos aparecen en el Herbario como tipo propio (`?tipo=project`) y en los relacionados. El tablero del Inicio no los cuenta.
- Las rutas `/proyectos` y `/proyectos/<slug>` responden 200 en GitHub Pages; el build crea una por cada proyecto publicado.

### Cambiado
- «Proyectos» en la navegación. Con seis secciones, la navegación de escritorio empieza en 1024 px; por debajo se usa el menú.

## [1.5.0] - 2026-10-12

Moss Nexus: página de presentación y acceso desde la navegación.

### Añadido
- Página **Moss Nexus** (`/nexus`), que presenta el sitio hermano con los flujos de n8n listos para copiar: qué es y para quién, el problema que resuelve, cómo funciona en tres pasos (explora, entiende, copia y pega), el acceso «Ir a Moss Nexus» y el aviso de que es un proyecto independiente, sin relación oficial con n8n GmbH. En español e inglés.
- Acceso a Nexus en la cabecera y en el menú móvil, con su marca. Entre 768 y 1024 px muestra solo la marca para que la cabecera quepa.
- Estilo de Nexus (tokens, superficies de vidrio, rejilla de puntos y degradado) aislado en la clase `.nexus`: solo lo usan la página y su acceso. Sigue el tema elegido en Moss con la paleta clara u oscura de Nexus.
- Fuentes Inter y JetBrains Mono de Nexus, cargadas solo al abrir `/nexus`.
- En el build, `nexus/index.html`, para que GitHub Pages responda 200 en esa ruta en lugar de 404 (lista `STATIC_ROUTES` en `vite.config.ts`).
- La URL de Nexus vive en una sola constante (`site.nexusUrl`), con una prueba que impide repetirla en el código.
- Este `CHANGELOG.md`, con el historial reconstruido desde 1.0.0, y la sección de versionado del README.

## [1.4.0] - 2026-10-12

Contenido sobre problemas reales de empresa.

### Añadido
- 8 guías del Manual: detectar y fusionar clientes duplicados, reporte de ventas mensual con variación, reporte diario automático por correo o Slack, sincronizar un formulario con el CRM sin duplicados, idempotencia en pagos y webhooks, paginación y límites de tasa, exportar CSV que Excel abre bien, y dinero y fechas con `Intl`. Cada una con diagrama y documentación oficial.
- 3 demos del Laboratorio: resumen de factura con IVA, exportar a CSV para Excel y reintentos con backoff y jitter.
- 3 artículos de la Bitácora: «El reporte que nadie quería hacer», «Datos sucios, el problema silencioso» y «Cuando un webhook llega dos veces».
- Pruebas del escape de CSV, el IVA por línea y las esperas de backoff.

### Cambiado
- Varias guías existentes enlazan las nuevas en «Relacionado».

### Corregido
- Una demo ancha ensanchaba la cuadrícula del Laboratorio y desbordaba la página en móvil.

## [1.3.0] - 2026-10-11

Idioma, diagramas y documentación oficial.

### Añadido
- Interfaz en español e inglés con selector ES/EN en la cabecera, guardado en el navegador y compartible con `?lang=en`. El contenido sigue en español y lo indica en inglés.
- Diagramas `flow` y `mindmap` escritos dentro del Markdown, dibujados con los colores del tema y accesibles como listas.
- Cuadro «Leer la documentación oficial» en el Manual, alimentado por `references` en el frontmatter.
- Un diagrama y referencias oficiales en las 8 guías del Manual.
- Pruebas del parser de diagramas y referencias.

### Cambiado
- «Explorar por etiqueta» del Herbario muestra las 16 etiquetas más usadas y despliega el resto con «Ver todas».

### Corregido
- Los buscadores mostraban dos anillos de foco.
- «Node» y «Node.js» aparecían como dos tecnologías distintas.

## [1.2.0] - 2026-10-11

Tablero del Inicio.

### Añadido
- «Signos vitales del jardín» en el Inicio: ritmo de crecimiento por mes, tecnologías más documentadas y reparto entre Laboratorio, Manual y Bitácora, con Recharts en un chunk aparte, esqueleto sin saltos y tablas alternativas accesibles.
- Datos de ejemplo cuando hay menos de 10 elementos reales.
- Tokens de color para las series de los gráficos en ambos temas.
- Enlace al sitio publicado en el README.

### Corregido
- `vite preview` no servía el sitio en `/Moss/` como en producción.

## [1.1.0] - 2026-10-11

Automatización con n8n.

### Añadido
- Demos del Laboratorio: generador de payloads para n8n y simulador de flujo n8n.
- Guías del Manual: entender webhooks y triggers, y orquestación y manejo de errores.
- Artículos de la Bitácora: «La naturaleza de Moss» y «Migrando scripts sueltos a flujos de n8n».
- Prueba que renderiza todas las demos del Laboratorio.

## [1.0.0] - 2026-10-10

Primera versión completa.

### Añadido
- **El Laboratorio:** 6 demos con vista previa en vivo y su código fuente copiable.
- **El Manual:** 6 guías en Markdown dentro del repositorio.
- **La Bitácora:** 5 artículos.
- **El Herbario:** búsqueda global que ignora tildes y tolera erratas, con filtros en la URL.
- Tema claro y oscuro, accesibilidad (teclado, foco visible, movimiento reducido, contraste AA) y adaptación a móvil.
- Páginas legales: términos, privacidad y protección de datos.
- Despliegue automático en GitHub Pages con cada push a `main`.

[Sin publicar]: https://github.com/Sergio-Velandia/Moss/compare/v1.21.0...HEAD
[1.21.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.20.0...v1.21.0
[1.20.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.19.0...v1.20.0
[1.19.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.18.0...v1.19.0
[1.18.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.17.0...v1.18.0
[1.17.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.16.2...v1.17.0
[1.16.2]: https://github.com/Sergio-Velandia/Moss/compare/v1.16.1...v1.16.2
[1.16.1]: https://github.com/Sergio-Velandia/Moss/compare/v1.16.0...v1.16.1
[1.16.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.15.0...v1.16.0
[1.15.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.14.0...v1.15.0
[1.14.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.13.0...v1.14.0
[1.13.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.12.9...v1.13.0
[1.12.9]: https://github.com/Sergio-Velandia/Moss/compare/v1.12.8...v1.12.9
[1.12.8]: https://github.com/Sergio-Velandia/Moss/compare/v1.12.7...v1.12.8
[1.12.7]: https://github.com/Sergio-Velandia/Moss/compare/v1.12.6...v1.12.7
[1.12.6]: https://github.com/Sergio-Velandia/Moss/compare/v1.12.5...v1.12.6
[1.12.5]: https://github.com/Sergio-Velandia/Moss/compare/v1.12.4...v1.12.5
[1.12.4]: https://github.com/Sergio-Velandia/Moss/compare/v1.12.3...v1.12.4
[1.12.3]: https://github.com/Sergio-Velandia/Moss/compare/v1.12.2...v1.12.3
[1.12.2]: https://github.com/Sergio-Velandia/Moss/compare/v1.12.1...v1.12.2
[1.12.1]: https://github.com/Sergio-Velandia/Moss/compare/v1.12.0...v1.12.1
[1.12.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.11.0...v1.12.0
[1.11.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.10.0...v1.11.0
[1.10.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.9.8...v1.10.0
[1.9.8]: https://github.com/Sergio-Velandia/Moss/compare/v1.9.7...v1.9.8
[1.9.7]: https://github.com/Sergio-Velandia/Moss/compare/v1.9.6...v1.9.7
[1.9.6]: https://github.com/Sergio-Velandia/Moss/compare/v1.9.5...v1.9.6
[1.9.5]: https://github.com/Sergio-Velandia/Moss/compare/v1.9.4...v1.9.5
[1.9.4]: https://github.com/Sergio-Velandia/Moss/compare/v1.9.3...v1.9.4
[1.9.3]: https://github.com/Sergio-Velandia/Moss/compare/v1.9.2...v1.9.3
[1.9.2]: https://github.com/Sergio-Velandia/Moss/compare/v1.9.1...v1.9.2
[1.9.1]: https://github.com/Sergio-Velandia/Moss/compare/v1.9.0...v1.9.1
[1.9.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.6.1...v1.7.0
[1.6.1]: https://github.com/Sergio-Velandia/Moss/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/Sergio-Velandia/Moss/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/Sergio-Velandia/Moss/releases/tag/v1.0.0
