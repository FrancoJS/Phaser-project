# Decisiones y preguntas abiertas

## Decisiones tomadas

### Proyecto y tecnología

- La primera versión será una demo lateral 2D de 10 a 15 minutos.
- Se desarrollará con Phaser, TypeScript y Vite para navegador.
- La resolución lógica provisional es `640×360`.
- Se utilizará Phaser Arcade Physics, escalado `FIT`, canvas centrado y configuración pixel art.
- El greybox inicial se construirá sin Tiled.
- La demo se mantendrá en una sola zona y una escena jugable principal.

### Cámara, estructura y alcance

- La cámara es completamente lateral.
- La estructura se inspira en el metroidvania mediante caminos, plataformas y combate, pero no será un metroidvania completo.
- No será un roguelike y la vista cenital está descartada.
- La demo irá desde la entrada hasta un jefe o minijefe y una revelación final.
- No se agregarán inventario, crafting, árbol de habilidades, mapa global, múltiples zonas, guardado complejo, backend o multijugador.

### Dirección visual y narrativa

- El mundo es ciencia ficción industrial con horror cósmico, megastructuras y biomecánica.
- El protagonista es un hombre ordinario que busca pruebas de la humanidad.
- La humanidad desapareció hace milenios y se considera un mito.
- Una máquina de observación detectó entidades fuera de la dimensión humana; la caída ocurrió desde el interior.
- Las entidades no se mostrarán claramente en la demo.
- La narrativa será principalmente ambiental y el asombro es la emoción central.
- Primero se valida el recorrido en gris; el arte temporal es válido durante el prototipo.

## Propuestas provisionales

- Representación visual del protagonista entre `32×48` y `40×56 px`.
- Collider aproximado de `22×40 px`, ligeramente más estrecho que el sprite.
- Tuning inicial centralizado para la futura Fase 1:
  - Velocidad máxima: `160 px/s`.
  - Aceleración terrestre: `1.200 px/s²`.
  - Frenado terrestre: `1.600 px/s²`.
  - Gravedad: `1.200 px/s²`.
  - Impulso de salto: `-420 px/s`.
  - Coyote time: `100 ms`.
  - Jump buffer: `120 ms`.
- El ataque inicial será temporal y no decidirá el arma definitiva.
- No se implementarán dash, bloqueo, parry o combo antes de validar ataque básico.
- El minijefe puede representar un primer paso de redención, no necesariamente la derrota principal.

Estas propuestas se validan en juego y pueden cambiar sin alterar la visión del proyecto.

## Preguntas abiertas

### Protagonista y derrota inicial

- ¿Por qué cree que la humanidad existió?
- ¿Qué prueba encontró antes del juego?
- ¿Qué pierde, qué error comete y qué culpa carga?
- ¿Qué significa su redención?
- ¿La derrota ocurre antes de la demo, al inicio, durante la activación o solo mediante sus consecuencias?
- ¿Es jugable o narrativa?
- ¿Cómo impulsa la búsqueda de la humanidad?

### Científico, catástrofe y entidades

- ¿Quién era el científico y trabajaba solo?
- ¿La máquina observó o abrió una conexión?
- ¿Su grabación es confiable? ¿Sobrevivió de alguna forma?
- ¿Cuánto duró la catástrofe y la humanidad desapareció o fue transformada?
- ¿Las máquinas actuaron por corrupción o por instrucciones humanas?
- ¿Qué son las entidades y por qué no pueden materializarse normalmente?
- ¿La señal continúa activa y el protagonista puede ser observado?

### Demo

- ¿Qué prueba humana concreta descubre el protagonista?
- ¿Qué activa la estructura y qué consecuencia provoca?
- ¿Por qué aparece el jefe, cuál era su función y cómo termina el encuentro?
- ¿La demo usa texto, voz o ambos?
- ¿Qué muestra exactamente la revelación final?
- ¿Qué color o lenguaje visual representa la señal?

### Producción

- Nombre definitivo del proyecto y del protagonista.
- Diseño final del protagonista, enemigo y jefe.
- Paleta, tile size y dirección final de la señal.
- Licencias y estrategia para música, ambiente y voces.
- Licencia final del proyecto antes de publicarlo.

## Gates

| Gate | Decisión requerida | Bloquea |
|---|---|---|
| G1 | Escala visual, collider, cámara y resolución | Producción de arte |
| G2 | Derrota o fracaso inicial y relación con la redención | Cierre del recorrido greybox |
| G3 | Prueba humana, activación y formato narrativo | Narrativa interactiva |
| G4 | Función, aparición y desenlace del minijefe | Jefe o minijefe |
| G5 | Paleta, tile size y siluetas | Producción de arte |
| G6 | Estrategia y licencias de audio/voz | Audio final |
| G7 | Aprobación de una dependencia de testing cuando exista lógica pura valiosa | Testing automatizado |

## Regla de decisión

Ante alternativas equivalentes, elegir la que permita terminar la demo, pueda probarse pronto, no obligue a diseñar el juego completo, refuerce misterio, escala o control, y pueda descartarse sin perder meses de trabajo.
