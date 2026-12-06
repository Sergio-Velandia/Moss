---
title: Hub de sergio-velandia.dev
description: La portada del dominio es una página que se construye mientras bajas, como un flujo de n8n. Doce cursores con nombre de nodo arman cada escena delante del visitante. Sin compilar, sin librerías, y sin JavaScript se lee entera.
type: project
status: desarrollo
theme: hub
version: 0.4.0
reviewedAt: 2026-12-06
repo: https://github.com/Sergio-Velandia/Sergio-Velandia.github.io
site: https://sergio-velandia.dev/
tags: [arquitectura, html, css, javascript, n8n, mejora progresiva, accesibilidad, decisiones, sitio estático]
technologies: [HTML, CSS, JavaScript]
createdAt: 2026-11-18
related: [project/moss-nexus, project/portafolio, manual/despliegue/dominio-propio-github-pages-cloudflare, manual/despliegue/que-se-vea-bien-al-compartirlo, journal/accesibilidad-que-no-se-ve]
---

## Ficha

El hub es la raíz de `sergio-velandia.dev`. Desde la v0.4.0 es una página larga que se construye mientras bajas, y se lee como un flujo de n8n:
- **Cada parte es un nodo.** Seis en total: el inicio, Moss Nexus, Moss, Moss Taste, el portafolio y el cierre.
- **Una línea conectora los une.**
- **Doce cursores con nombre de nodo real de n8n arman cada escena** delante del visitante. Son Webhook, AI Agent, Code, HTTP Request, Set, IF, Merge, Switch, Schedule Trigger, Google Sheets, Gmail y Wait; en celular van cinco.

No tiene backend, ni cuentas, ni formulario.

**Problema que resuelve:** la raíz del dominio empezó como una redirección al portafolio ([`4ea8562`](https://github.com/Sergio-Velandia/Sergio-Velandia.github.io/commit/4ea8562)). Con cuatro proyectos, quien llegaba a `sergio-velandia.dev` acababa en uno solo sin saber que existían los demás. El hub los presenta a la vez y dice a qué me dedico: automatización con n8n, desarrollo Full-Stack y análisis de datos con Power BI.

Además es el **repositorio de usuario** de GitHub Pages: guarda el `CNAME` del que dependen los cuatro proyectos, el `robots.txt` con los sitemaps de todos y el 404 de la raíz. Cómo se trabaja en él está en su [README](https://github.com/Sergio-Velandia/Sergio-Velandia.github.io#readme).

**Estado real (v0.4.0, en desarrollo):** cuatro versiones, cada una con su tag.

| Versión | Qué trajo |
|---|---|
| v0.1.0 | La capa base sin JavaScript |
| v0.2.0 | Una escena 3D con three.js |
| v0.3.0 | Un flujo de n8n dirigido por el scroll, con GSAP |
| v0.4.0 | La página que se construye con el swarm, sin ninguna librería |

El repositorio tiene CHANGELOG desde la 0.3.0. No tiene `package.json`: la versión vive en el CHANGELOG y en los tags.

## Arquitectura

```mindmap
Hub
- Capa base :: HTML y CSS, sin JavaScript
  - seis escenas en orden de lectura
  - todo construido y la línea llena
  - capturas de los sitios en WebP
- Swarm :: swarm.js, sin librerías
  - doce agentes, cinco en celular
  - cuadro de selección arrastrado
  - HUD en lenguaje de n8n
- Línea conectora :: sigue al scroll
  - animation-timeline en CSS
  - respaldo con requestAnimationFrame
- Repositorio raíz :: lo que comparte el dominio
  - CNAME
  - robots.txt con los sitemaps
  - 404.html de la raíz
```

La **capa base** es el contenido completo: las seis escenas en orden de lectura, con cada pieza que se construye marcada con `data-build`. Sin JavaScript o con movimiento reducido, se ve ya construida y con la línea conectora llena.

Encima, el **swarm** construye cada escena cuando su parte de arriba cruza el 65 % de la pantalla. Cada agente vuela a la esquina de su pieza y arrastra en diagonal un cuadro de selección, que crece pegado a su punta, como en un editor de diseño. Al soltar aparecen los ocho tiradores, la medida y la pieza, que se teclea o se funde dentro.

Cada proyecto lleva su propio color, tomado del tema oscuro de su sitio. Ese color aparece en:
- el halo de su escena;
- el nodo de la línea;
- la cabecera de su tarjeta, que tiene forma de nodo de n8n;
- el botón;
- las cajas de construcción.

No hay paso de compilación: GitHub Pages publica los archivos tal como están. Las herramientas de `_herramientas/` se corren a mano y no se publican.

## Flujo de datos

```flow
# Lo que decide la página al cargar
Script del head :: pone la clase js antes del primer pintado
? ¿swarm.js arranca en menos de 4 s?
+ Swarm :: construye cada escena al entrar en pantalla | ! Capa base :: todo a la vista
? ¿Movimiento reducido?
+ Todo construido :: sin agentes, con la línea llena | ! Escena por escena :: una a la vez
```

Un `<script>` corto en el `<head>` pone la clase `js` antes del primer pintado. Solo con ella se ocultan las piezas que el swarm va a construir. Si `swarm.js` no carga, falla o tarda más de 4 segundos, la clase se quita y todo vuelve a la vista. Con movimiento reducido no hay agentes: todo aparece construido.

El scroll **dispara, no arrastra**:
- Cada escena se construye una vez y lo construido se queda al subir.
- Las escenas van de una en una. Si llega una nueva mientras otra se construye, la anterior termina al instante.
- Las que quedaron atrás por un salto, la tecla Fin o un ancla aparecen completas de una vez.

La línea conectora, en cambio, sí sigue al scroll, con `animation-timeline: view()`.

Hay más formas de llegar a todo construido:
- Esc o «Mostrar todo» construyen lo que falta.
- La sesión recuerda lo ya construido, y al recargar en la misma pestaña aparece completo.
- Si el foco del teclado cae en una escena sin construir, esa escena aparece al instante.

## Decisiones

- **Decisión:** una página que se construye delante del visitante, como un flujo de n8n. **En vez de:** el flujo dirigido por el scroll de la v0.3.0. **Porque:** muestra la automatización en lugar de describirla, y cada parte de la página es un nodo que se ejecuta.
- **Decisión:** sin librerías, con `IntersectionObserver`, CSS y un solo archivo de JavaScript. **En vez de:** GSAP y ScrollTrigger. **Porque:** el efecto no los necesita, y la raíz del dominio debe ser lo más difícil de romper.
- **Decisión:** el texto real queda en el DOM y encima se teclea una copia oculta para el lector de pantalla. **En vez de:** escribir letra a letra en el elemento. **Porque:** el lector lee siempre el texto completo. Además, la copia trae todo el texto desde el principio y solo cambia la opacidad de cada letra, así que nada se mueve: CLS 0.
- **Decisión:** cada proyecto con su color, tomado del tema oscuro de su propio sitio. **En vez de:** un solo acento para todo el hub. **Porque:** la página se veía plana y las tarjetas eran iguales. Los colores no se inventan, y todos pasan AA, con 5:1 o más en el texto.
- **Decisión:** las tarjetas no llevan versiones ni cifras. **En vez de:** mostrar la versión y las cuentas de cada proyecto. **Porque:** se desactualizan, y la portada no debe necesitar mantenimiento cada vez que un proyecto publica.

## Lecciones

- **Algo que aparece no es un salto de diseño; algo que se mueve, sí.** El primer cursor del tecleo era un `::after` que avanzaba con cada letra, y eso sumaba CLS. El cursor actual se crea nuevo en cada paso en lugar de desplazarse.
- **Animar entre transformaciones distintas no va en línea recta.** El borde derecho del cuadro de selección iba 17 px adelantado al cursor porque empezaba en `scaleY(0)` y terminaba en `translateX(…) scaleY(1)`. Con las mismas funciones en los dos extremos, va pegado.
- **Una medida con el equipo cargado no dice nada.** Con la CPU por encima del 30 %, Lighthouse daba números de 66 a 87 incluso para la página sin JavaScript. Para comparar dos versiones sirvió más medirlas intercaladas en el mismo navegador.
- **Lo que comparte el dominio se amplía, no se reescribe.** El `robots.txt` declara los sitemaps de todos los sitios: cada proyecto nuevo suma su línea sin borrar las demás.

## Roadmap

Sin fechas. El repositorio no tiene ROADMAP propio; esto es lo que falta hoy:

- Probarla en Firefox, Safari y un teléfono real.
- Medir Lighthouse con el equipo libre.
- La `v1.0.0`, cuando el diseño esté cerrado.
