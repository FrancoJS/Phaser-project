Idioma

Responder, documentar y explicar en español.

El código, nombres de clases, funciones y archivos pueden mantenerse en inglés.

No traducir APIs ni conceptos técnicos establecidos.

Objetivo del repositorio

Este repositorio contiene una demo lateral 2D de entre 10 y 15 minutos creada con Phaser, TypeScript y Vite.

No se está construyendo todavía el metroidvania completo. El objetivo es validar movimiento, combate, atmósfera, dirección visual, narrativa ambiental y escala del mundo.

Fuente de verdad

Antes de proponer o implementar cambios, leer:

README.md

docs/GAME_VISION.md

docs/DEMO_SCOPE.md

docs/GAMEPLAY.md

docs/TECHNICAL_DESIGN.md

El documento específico relacionado con la tarea.

No inventar decisiones narrativas, artísticas o jugables que estén marcadas como pendientes.

Forma de trabajar

Inspeccionar el repositorio antes de modificarlo.

Trabajar en fases pequeñas.

Implementar una sola fase o objetivo verificable por tarea.

Evitar arquitectura diseñada para un juego completo.

No agregar dependencias sin justificar su necesidad.

Reutilizar capacidades de Phaser antes de crear abstracciones propias.

Mantener componentes y sistemas simples.

No producir arte final antes de validar escala, movimiento y cámara.

No ampliar el alcance de la demo.

Detenerse después de completar la fase solicitada.

Validación mínima

Después de cada cambio:

Ejecutar formato o lint si existe.

Ejecutar pruebas relacionadas si existen.

Ejecutar npm run build.

Revisar el diff.

Informar qué se cambió, cómo se verificó y qué queda pendiente.

Pruebas

Priorizar pruebas útiles:

Funciones puras.

Transiciones de estado.

Cálculos de daño.

Máquina de estados del personaje.

Reglas del jefe.

Carga de configuración.

No intentar probar visualmente Phaser mediante unit tests complejos si el costo supera el beneficio. Para gameplay, incluir pasos de verificación manual concretos.

Restricciones de alcance

No agregar sin una solicitud explícita:

Inventario completo.

Crafting.

Árbol de habilidades.

Varias armas.

Misiones secundarias.

Múltiples zonas.

Mapa global completo.

Guardado complejo.

Tienda.

Sistema de estadísticas.

Multijugador.

Backend.

Frameworks de interfaz como Angular o React.

Referencias:

Blasphemous, BLAME!, Hollow Knight, Ender Lilies, Ender Magnolia, Katana ZERO, Dead Cells, Enter the Gungeon y Terraria son referencias conceptuales.

No copiar:

Personajes.

Enemigos.

Iconografía.

Escenarios.

Sprites.

Animaciones.

Textos.

Música.

Composiciones reconocibles.

Toda propuesta debe reinterpretar las influencias con una identidad propia.
