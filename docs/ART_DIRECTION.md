Dirección artística

## Propósito

La demo debe comunicar ciencia ficción industrial, horror cósmico, decadencia y escala monumental. El contraste entre carne, metal, ruina, maquinaria activa, oscuridad y luces lejanas debe sostener la narrativa ambiental.

No se producirá arte final antes de validar control, cámara, escala y recorrido en greybox.

## Decisiones tomadas

- El proyecto utiliza pixel art.
- La vista es lateral y el protagonista debe sentirse pequeño frente al mundo.
- La identidad visual combina megastructuras industriales, horror cósmico y biomecánica.
- Los exteriores deben incluir espacios liminales, construcciones absurdas y estructuras gigantes difíciles de reconocer como obras humanas.
- La comunidad del protagonista contrasta con el exterior mediante vegetación, actividad cotidiana y un cielo artificial visible dentro de un espacio cerrado.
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
| G1 | Resuelto para V1: representación `36×52`, collider `22×40`, cámara y composición validados en `640×360` | Revisión antes de animación final |
| G5 | Resuelto para V1: paleta y siluetas aprobadas a partir del mockup; no se adopta todavía un tileset global | Producción de animaciones y variantes |

## Producción visual V1 integrada

- Paleta: negro azulado, acero frío, óxido contenido y rojo apagado para vigilancia.
- El verde menta pálido queda reservado para la criatura y tecnología protectora.
- Protagonista estático de `36×52 px`; su herramienta visual sigue siendo provisional y no decide el arma definitiva.
- Enemigo fusionado de `46×64 px` y guardián de `140×180 px`.
- Fondos diferenciados para acceso, cámara del guardián y revelación final.
- Plataformas, puertas, señal de peligro y checkpoint reemplazan sus representaciones de greybox.
- Los colliders y distancias de gameplay no fueron modificados por la integración artística.

Los sprites V1 son ilustraciones estáticas con volteo, tint y feedback de estado. Siguen pendientes los frames de idle, carrera, salto, ataque, daño y ataques del guardián antes de considerar terminada la animación de producción.

El manifiesto y los prompts de producción se encuentran en [ART_ASSET_MANIFEST.md](ART_ASSET_MANIFEST.md).


## Conceptos de la nueva apertura

- [Precipicio occidental V2](concepts/opening/01-precipice-v2.png): pozo industrial cerrado, plataforma quebrada, silencio, vacío, equipo respiratorio y puerta hacia la comunidad.
- [Comunidad](concepts/opening/02-community.png): refugio humano, vegetación, trabajo cotidiano y cielo proyectado.
- [Puente oriental](concepts/opening/03-east-bridge.png): salida del hogar, arquitectura monumental y ausencia de los compañeros.

Estas imágenes validan contraste, composición y atmósfera. No son fondos finales ni deben integrarse directamente en Phaser sin una adaptación jugable y una revisión a `640×360`.
