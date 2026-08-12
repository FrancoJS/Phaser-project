Alcance de la demo

## Objetivo

La primera versión es una demo lateral 2D de 10 a 15 minutos. Debe validar movimiento, combate básico, exploración, narrativa ambiental, escala y atmósfera; no pretende construir el metroidvania completo.

## Recorrido previsto

El recorrido debe presentar estos hitos en este orden general:

1. Apertura silenciosa en el precipicio occidental y animación de levantarse.
2. Esclusa occidental, recorrido por la comunidad y presentación del cielo artificial.
3. Punto de encuentro vacío, esclusa oriental y cruce del puente monumental.
4. Búsqueda de los compañeros, primer encuentro con la criatura y llegada al guardián.
5. Derrota jugable ante el guardián y rescate de la criatura.
6. Acceso de emergencia, primera señal de peligro y primer enemigo biomecánico.
7. Exploración y recorrido bajo presión mientras la instalación reacciona a la presencia humana.
8. Checkpoint, cámara de vigilancia y encuentro final con el mismo guardián.
9. Revelación visual provisional de la megastructura.

La apertura detallada se documenta en [OPENING_SEQUENCE.md](OPENING_SEQUENCE.md).

El presupuesto inicial de tiempo es una referencia de greybox, no un guion rígido:

| Hito | Presupuesto inicial |
|---|---:|
| Precipicio, comunidad y puente | 0:00–3:30 |
| Criatura, guardián y derrota | 3:30–5:00 |
| Acceso, peligro y primer enemigo | 5:00–7:00 |
| Exploración y presión | 7:00–10:00 |
| Checkpoint y guardián | 10:00–13:30 |
| Revelación | 13:30–15:00 |

La nueva apertura aumenta considerablemente la densidad de la demo. Estos tiempos deben medirse con partidas reales y podrán exigir recortar conversaciones, plataformas o recorrido intermedio para conservar la meta de 10 a 15 minutos.

## Decisiones tomadas

- La demo usa una única zona y una única escena jugable principal.
- La cámara es completamente lateral.
- Habrá caminos, plataformas y combate básico.
- El recorrido termina con una revelación visual, no con una aventura cerrada.
- La demostración no requiere un mapa interconectado completo.
- El jefe no debe ser, por defecto, una derrota obligatoria al final de los 15 minutos.
- El guardián que casi mata al protagonista en el prólogo es la misma presencia que se revela completa al final.
- La criatura rescata al protagonista en el prólogo, abre puertas selladas y funciona como guía indirecta; no requiere IA de acompañante durante la demo.
- Una prueba definitiva sobre el origen histórico de la nave y la activación de una estructura mayor no forman parte de esta demo.

## Propuestas provisionales

- La entrada puede enseñar movimiento sin texto explícito.
- El primer enemigo debe aparecer después de una señal ambiental de peligro.
- El sistema de vigilancia puede comunicar la presión mediante alarmas visuales, puertas y maquinaria que despierta.
- La criatura podría habilitar parry en un juego posterior; esta habilidad no se implementa en la demo.

Estas propuestas se validan en greybox y no son decisiones narrativas definitivas.

## Preguntas abiertas y gates

| Gate | Decisión pendiente | Bloquea |
|---|---|---|
| G2 | Resuelto: derrota jugable inicial al seguir a la criatura hasta el guardián | Cierre del recorrido greybox |
| G3 | Reformulado: el jugador ya ve humanos; la prueba del origen de la nave y su activación quedan fuera de la demo | Narrativa histórica futura |
| G4 | Resuelto provisionalmente: golpe frontal, pulso de área, carga corta y supervivencia desactivada | Implementación y ajuste del jefe |
| G8 | Validar con cinco partidas externas el ritmo y la duración real de la apertura ya implementada | Cierre definitivo del ajuste temporal de la apertura |

La derrota inicial ocurre al comienzo y no equivale a una derrota forzada al final de la demo. El protagonista comete el error de seguir a la criatura desconocida; el guardián de vigilancia casi lo mata y la criatura lo rescata. La relación exacta entre este error, la búsqueda de la humanidad y la redención completa sigue abierta para el juego posterior.

## Fuera de alcance

- Inventario, crafting, árbol de habilidades o sistema de estadísticas.
- Varias armas, combos completos, dash, parry o habilidades metroidvania definitivas.
- Múltiples zonas, mapa global, misiones secundarias, tienda o backend.
- Guardado complejo, multijugador o frameworks de interfaz.
- Arte final antes de validar movimiento, cámara, escala y recorrido.
