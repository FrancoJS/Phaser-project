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
- El protagonista es un explorador ordinario perteneciente a una comunidad humana aislada.
- La humanidad abandonó su planeta hace milenios y sobrevive fragmentada en comunidades que desconocen la existencia de las demás.
- Una mente humana excepcional descubrió seres interdimensionales, perdió la razón y no fue creída; la tecnología o circunstancia exacta de la observación sigue abierta.
- Las entidades no se mostrarán claramente en la demo.
- La narrativa será principalmente ambiental y el asombro es la emoción central.
- Primero se valida el recorrido en gris; el arte temporal es válido durante el prototipo.
- La derrota inicial de la demo es jugable: el protagonista sigue a una criatura desconocida hasta un guardián de vigilancia, que casi lo mata; la criatura lo rescata.
- El guardián del prólogo es la misma presencia que se revela completa al final de la demo.
- La criatura abre puertas selladas y guía indirectamente al protagonista; no tendrá IA de acompañante en la demo.
- La prueba del origen histórico de la nave y la activación de una estructura mayor no se incluirán en la demo.
- El guardián será un jefe de vigilancia que sobrevive desactivado tras el encuentro final.

### Reset de integración visual

- La ejecución visual V1 integrada fue retirada del runtime; no define la producción V2.
- La demo vuelve a placeholders geométricos neutrales sin modificar layout ni reglas de gameplay.
- La producción visual futura comienza con conceptos aprobados y análisis de composición; los conceptos no son assets jugables por defecto.
- Las capas y factores de parallax se decidirán por escena después de analizar cada concepto.


### Nave, comunidades y nueva apertura

- La humanidad vive dentro de una nave capaz de expandir su infraestructura según necesidades humanas.
- Las guerras y otra causa desconocida dejaron su expansión fuera de control.
- Cada comunidad conserva una parte incompleta o contradictoria de la historia.
- Muchas comunidades creen que podrían habitar aquello que sus antepasados llamaban "Tierra".
- La comunidad del protagonista es estable, tiene vegetación, habitantes y un cielo artificial.
- El aire exterior no es respirable y las entradas usan esclusas de despresurización.
- La demo comienza con el protagonista sentado al borde de un precipicio, mirando hacia la izquierda.
- El camino avanza hacia la derecha: esclusa occidental, comunidad, punto de encuentro vacío, esclusa oriental y puente monumental.
- Sus compañeros ya partieron cuando llega al punto de encuentro.
- Después del puente, la búsqueda de los compañeros conduce al encuentro con la criatura y posteriormente con el guardián.
- El primer bloque, hasta el puente, no requiere combate, enemigos ni criatura.
- La comunidad tiene tres NPC interactivos y cuatro habitantes ambientales.
- Los compañeros son una exploradora veterana y un explorador joven que salieron por movimiento capaz de abrir rutas selladas.
- La comunidad cree vivir en la Tierra y su cielo artificial funciona con costuras y proyectores visibles.
- El puente es contemplativo y termina con dos rastros humanos y una marca no humana.
- La apertura usa diálogo lineal breve, sin nombres propios, voz ni decisiones.
- El audio de este tramo es procedural y exclusivamente diegético.

## Propuestas provisionales

- Representación visual final del protagonista y sus módulos de producción.
- Capas, factores de parallax, paleta, tileset, iluminación y siluetas V2.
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
- La criatura puede vincularse con parry en el juego posterior; esa mecánica no se implementará en la demo.
- El set provisional del guardián usa golpe frontal, pulso de área y carga corta; se validará y ajustará mediante juego.

Estas propuestas se validan en juego y pueden cambiar sin alterar la visión del proyecto.

## Preguntas abiertas


### Comunidad, compañeros y apertura

- Nombre definitivo de la comunidad.
- Nombre y relación personal exacta de los dos compañeros con el protagonista.
- Momento exacto de aparición de la criatura después del puente.
- Qué contenido debe recortarse si la nueva apertura supera el presupuesto de 15 minutos.

### Protagonista y derrota inicial

- ¿Qué versión del pasado humano aprendió en su comunidad?
- ¿Qué fragmento histórico conserva su comunidad?
- ¿Qué pierde durante el incidente, qué culpa carga y qué significa su redención?
- ¿Cómo impulsa la búsqueda de la humanidad?

### Científico, catástrofe y entidades

- ¿Quién era el científico y trabajaba solo?
- ¿La máquina observó o abrió una conexión?
- ¿Su grabación es confiable? ¿Sobrevivió de alguna forma?
- ¿Cuánto duraron las guerras y cuántas comunidades sobrevivieron?
- ¿Las máquinas actuaron por corrupción o por instrucciones humanas?
- ¿Qué son las entidades y por qué no pueden materializarse normalmente?
- ¿La señal continúa activa y el protagonista puede ser observado?

### Demo

- ¿Qué ataques, duración y desenlace jugable tendrá el guardián?
- ¿La demo usa texto, voz o solo narrativa ambiental mínima?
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
| G2 | Resuelto: derrota jugable inicial y rescate de la criatura | Cierre del recorrido greybox |
| G3 | Reformulado: el origen de la nave y una activación mayor quedan fuera de la demo | Narrativa histórica futura |
| G4 | Resuelto provisionalmente: guardián de vigilancia, tres ataques legibles y supervivencia desactivada | Implementación y ajuste del jefe |
| G5 | Paleta, tile size y siluetas | Producción de arte |
| G6 | Estrategia y licencias de audio/voz | Audio final |
| G7 | Aprobación de una dependencia de testing cuando exista lógica pura valiosa | Testing automatizado |
| G8 | Resuelto en contenido; pendiente medir duración con cinco playtests externos | Validación final de ritmo |

## Regla de decisión

Ante alternativas equivalentes, elegir la que permita terminar la demo, pueda probarse pronto, no obligue a diseñar el juego completo, refuerce misterio, escala o control, y pueda descartarse sin perder meses de trabajo.
