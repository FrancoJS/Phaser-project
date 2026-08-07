Dirección artística

## Propósito

La demo debe comunicar ciencia ficción industrial, horror cósmico, decadencia y escala monumental. El contraste entre carne, metal, ruina, maquinaria activa, oscuridad y luces lejanas debe sostener la narrativa ambiental.

No se producirá arte final antes de validar control, cámara, escala y recorrido en greybox.

## Decisiones tomadas

- El proyecto utiliza pixel art.
- La vista es lateral y el protagonista debe sentirse pequeño frente al mundo.
- La identidad visual combina megastructuras industriales, horror cósmico y biomecánica.
- La demo debe mostrar belleza dentro de la decadencia, sin convertir el escenario en una masa visual uniforme.
- Las referencias se usan para cualidades abstractas y no para copiar personajes, iconografía, paletas, escenarios, composiciones ni assets.
- Krita se utilizará para bocetos y mockups; Aseprite para sprites y animaciones cuando corresponda.

## Propuestas provisionales

- Resolución lógica: `640×360`.
- Representación visual provisional del protagonista: entre `32×48` y `40×56 px`.
- Collider provisional: aproximadamente `22×40 px`, más estrecho que el sprite.
- Debe existir una separación legible entre fondo, plano jugable y elementos de gran escala.
- La cámara debe permitir leer plataformas y, al mismo tiempo, reservar espacio para la arquitectura monumental.

Los valores de escala no son finales y deben validarse con greybox, cámara, distancias de salto y legibilidad real a `640×360`.

## Validación visual V1

Después de la Fase 1 se creará un mockup estático en Krita o Aseprite. No será arte final ni una producción de tilesets.

El mockup debe incluir:

- Lienzo de `640×360`.
- Protagonista provisional en las dos escalas candidatas.
- Plataforma jugable.
- Estructura industrial monumental.
- Puerta u otro elemento de escala extrema.
- Fondo separado del plano jugable.
- Prueba de silueta, contraste y cantidad de escenario visible.

El resultado documentará ajustes propuestos para escala visual, collider, cámara o distancias. La validación es no bloqueante para el prototipo de combate, pero informa el gate G1 antes de la producción artística.

## Preguntas abiertas y gates

| Gate | Decisión pendiente | Bloquea |
|---|---|---|
| G1 | Validar escala, collider, cámara, composición y resolución | Producción de arte |
| G5 | Aprobar paleta, tile size y siluetas | Producción de arte |

Siguen abiertas la paleta final, el tile size, el diseño del protagonista, la forma de la señal y las siluetas definitivas de enemigo, jefe y maquinaria.
