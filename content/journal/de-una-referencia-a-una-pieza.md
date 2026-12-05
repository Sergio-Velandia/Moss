---
title: De una referencia a una pieza
description: Una página que se arma sola, con cinco cursores que construyen cada bloque. Se veía muy bien y rompía casi todas las reglas del movimiento. Lo que tenía, por qué fallaba y cómo quedó la pieza del Laboratorio.
type: journal
category: Aprendizajes
tags: [animación, movimiento, accesibilidad, rendimiento, referencias, laboratorio]
technologies: [JavaScript, CSS, React]
createdAt: 2026-12-05
related: [lab/enjambre-que-construye, manual/movimiento/las-reglas-que-no-se-negocian, manual/movimiento/direccion-de-secuencia, journal/lo-que-encontraron-las-capturas]
---

## La referencia

Era un solo archivo HTML: la portada de un estudio de software inventado, con cabecera, un titular grande, dos botones, un gráfico y un pie. Al cargar, la página estaba vacía, y cinco cursores de colores, cada uno con su nombre («Planner», «Layout», «Text-AI»…), salían del centro y la iban construyendo. Cada cursor iba a un bloque, dibujaba una caja azul con sus medidas en píxeles, y el bloque aparecía. Los textos se escribían letra a letra, con un cursor parpadeante al final.

Es una idea muy buena para mostrar un trabajo en paralelo: se entiende sin leer nada. Quería una pieza así en el Laboratorio. Pero al revisarla contra [las reglas del movimiento](/manual/movimiento/las-reglas-que-no-se-negocian), salió una lista larga.

## Lo que rompía

| En la referencia | Qué regla rompía | Qué pasaba |
| --- | --- | --- |
| `[data-build] { opacity: 0 }` en el CSS | Nada importante depende de la animación | Si el JavaScript no corría, la página quedaba en blanco |
| `.wire-box { transition: all 0.25s }` | Solo `transform` y `opacity` | La caja crecía animando `width` y `height`, que recalculan el diseño en cada cuadro |
| El texto reescrito cada 18 ms con un `\|` al final | El texto animado sigue siendo texto | Un lector de pantalla podía encontrar «Systems th\|» a mitad de camino |
| Ninguna regla para `prefers-reduced-motion` | El movimiento es opcional | Cinco cursores volando, sí o sí |
| Arrancaba sola al cargar, sin forma de detenerla | Una apertura se puede saltar | Solo había un botón para repetirla |
| Cajas en `position: fixed`, medidas una sola vez | — | Si alguien hacía scroll mientras se construía, las cajas quedaban donde ya no estaba el bloque |
| Tres de sus cinco colores (`#f24e1e`, `#a259ff`, `#ff7262`) son los del logo de Figma | La identidad no se copia | Una pieza de Moss no puede parecer de otra herramienta |

Ninguno de estos fallos se ve con el JavaScript cargado, sin movimiento reducido y sin tocar el scroll, que es como se prueba casi siempre. Por eso pasan.

## Cómo quedó

```flow
# La misma idea, con las reglas
HTML completo :: la página se ve entera sin JavaScript
? ¿Movimiento permitido?
+ Enjambre :: cinco cursores toman piezas de una sola cola | ! Página entera :: sin cursores ni construcción
Caja :: crece con scale desde su esquina
+ Pieza :: aparece con opacity o se descubre con clip-path
```

En palabras: la página empieza completa en el HTML, así que sin JavaScript se ve entera. Si el movimiento está permitido, cinco cursores toman piezas de una sola cola y las construyen en paralelo; con movimiento reducido no hay cursores ni construcción, solo la página. Cada caja de medidas crece con `scale` desde su esquina, y cada pieza aparece con `opacity` o se descubre con `clip-path`.

Lo que cambió, uno por uno:

- **El estado «sin construir» lo pone el JavaScript.** La página se dibuja entera, y al arrancar el enjambre la vacía. Si no arranca, no pasa nada.
- **Las cajas crecen con `transform: scale()`**, desde la esquina de arriba a la izquierda. El ojo ve lo mismo y el navegador no recalcula nada.
- **El texto está entero desde el principio.** Lo que se anima es una máscara con `clip-path`, como en el [revelado por máscara](/laboratorio/revelado-por-mascara). Un lector de pantalla lee la frase completa en cualquier momento.
- **Con movimiento reducido no hay enjambre.** La página aparece entera.
- **«Detener»** deja todo construido al instante, y la construcción completa dura unos dos segundos.
- **Las medidas son relativas al contenedor y se toman en cada paso**, no una vez al inicio. El scroll ya no las desalinea.
- **La paleta es la de Moss**: los cinco colores salen de sus tokens, con contraste alto en los dos temas.

El reparto del trabajo se quedó como estaba, porque era lo mejor de la referencia: **una sola cola y cinco trabajadores que toman la siguiente pieza libre**. Como el JavaScript corre en un solo hilo, `siguiente++` no necesita candados: ningún cursor puede tomar la misma pieza que otro.

## Cómo lo probé

- **En la pieza:** que la página se vea entera antes de que arranque y al pulsar «Detener», que con movimiento reducido no aparezcan cursores, que solo cambien `transform`, `opacity` y `clip-path`, y que axe no marque nada en los dos temas.
- **Lo que no probé:** en Firefox ni en Safari, igual que el resto de las piezas de movimiento.

## Lo que me llevo

- **Una referencia es una idea, no un código para copiar.** La de esta era muy buena; su implementación, no.
- **Los fallos de movimiento no se ven en tu equipo.** Se ven sin JavaScript, con movimiento reducido, con un lector de pantalla o haciendo scroll a mitad. Por eso las reglas son una lista, y la lista se recorre.
- **Casi todo se arregla sin perder el efecto.** Solo hizo falta cambiar qué propiedad se anima y quién pone el estado inicial.

La pieza está en el Laboratorio: [Un enjambre que construye la interfaz](/laboratorio/enjambre-que-construye).
