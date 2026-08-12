Roadmap de desarrollo

Principio

El objetivo es terminar una demo vertical, no construir el juego completo.

Cada fase debe producir un resultado jugable o verificable.

Fase 0 — Preparación del repositorio

Objetivo

Dejar el proyecto estable antes de implementar gameplay.

Tareas

Ejecutar el proyecto.

Confirmar npm run dev.

Confirmar npm run build.

Revisar la plantilla.

Eliminar ejemplos solo cuando se comprenda su función.

Crear documentación.

Revisar el diff y conservar los cambios organizados por fase.

No crear commits ni publicar cambios salvo solicitud expresa.

Resultado verificable

Proyecto ejecutándose.

Build exitoso.

Documentación disponible.

Estado inicial guardado en Git.

Fase 1 — Greybox y controlador

Objetivo

Crear una sala gris donde el personaje pueda moverse.

Tareas

Definir resolución provisional.

Crear suelo y plataformas.

Crear jugador temporal.

Movimiento horizontal.

Salto.

Gravedad.

Colisiones.

Cámara.

Debug visual.

Ajustar sensación de control.

No incluir

Arte final.

Enemigos.

Jefe.

Menús.

Historia completa.

Resultado verificable

Una persona puede caminar y saltar durante varios minutos sin errores ni frustración evidente.

Fase 2 — Prototipo de combate

Objetivo

Validar el ataque básico y la reacción al daño.

Tareas

Ataque temporal.

Hitbox.

Hurtbox.

Vida.

Daño.

Retroceso.

Invulnerabilidad.

Sonido temporal.

Partículas mínimas.

Enemigo estático de prueba.

Resultado verificable

El jugador puede golpear un objetivo, recibir daño y comprender claramente ambos eventos.

Fase 3 — Primer enemigo

Objetivo

Crear un combate pequeño y legible.

Tareas

Diseñar enemigo provisional.

Estados.

Detección.

Movimiento.

Ataque.

Reacción.

Muerte.

Ajustar arena.

Primera prueba con otra persona.

Resultado verificable

El jugador puede aprender el patrón y derrotarlo sin instrucciones externas.

Fase 4 — Recorrido completo en gris

Objetivo

Construir todo el flujo de la demo desde el inicio hasta la revelación final.

Tareas

Dividir el recorrido en segmentos.

Crear el precipicio occidental, las dos esclusas, la comunidad y el puente oriental.

Implementar el punto de encuentro vacío y una evidencia provisional de los compañeros.

Crear plataformas.

Colocar enemigos.

Crear prólogo jugable, puerta sellada y rescate provisional de la criatura.

Crear rastros indirectos de la criatura y zonas de presión del sistema de vigilancia.

Implementar cambio de ritmo.

Marcar arena del jefe.

Crear revelación final con formas provisionales.

Medir duración.

Resultado verificable

La demo puede recorrerse de principio a fin en 10 a 15 minutos usando arte temporal.

Fase 5 — Narrativa ambiental mínima

Objetivo

Integrar el prólogo, los rastros de la criatura y la presencia del guardián sin explicar el mundo mediante exposición directa.

Tareas

Validar que el prólogo comunique seguir a la criatura, peligro y rescate.

Usar únicamente luces, puertas, maquinaria y composición provisional.

No integrar prueba humana, activación ni grabación en esta demo.

Resultado verificable

El jugador comprende, sin texto obligatorio, que siguió a una criatura, fue detectado por un guardián y llegó a su cámara de vigilancia.

Fase 6 — Jefe o minijefe

Objetivo

Crear un cierre jugable.

Tareas

Concepto.

Silueta.

Dos o tres ataques.

Estados.

Arena.

Vida.

Muerte.

Checkpoint.

Balance.

Pruebas externas.

Resultado verificable

El jefe puede completarse, enseña patrones claros y dura pocos minutos.

Fase 7 — Exploración visual

Objetivo

Iniciar nuevamente la dirección visual desde conceptos aprobados, sin reutilizar la ejecución V1 retirada.

Tareas

Recibir y aprobar conceptos por tramo.

Analizar composición y función jugable antes de separar planos.

Definir módulos y assets solo después del análisis.

No fijar paleta, capas, parallax, tileset, siluetas ni iluminación sin conceptos aprobados.

Resultado verificable

Existe un concepto aprobado y un análisis de composición que permite planificar assets sin integrar ilustraciones completas directamente.

Fase 8 — Producción de arte

Objetivo

Producir e integrar gradualmente assets V2 a partir de conceptos aprobados.

Orden

Por cada escena: separación por profundidad, módulos, producción, integración Phaser, animación ambiental y validación en juego.

El orden concreto se decidirá tras aprobar los conceptos; no se deriva de la ejecución V1 retirada.

Resultado verificable

La demo mantiene gameplay estable mientras los placeholders se reemplazan solo por assets V2 validados en juego.

Fase 9 — Audio y atmósfera

Objetivo

Aumentar el impacto emocional.

Tareas

Ambiente.

Pasos.

Movimiento.

Golpes.

Daño.

Maquinaria.

Alarma.

Grabación.

Música.

Silencio intencional.

Sonido de revelación.

Resultado verificable

La demo transmite atmósfera con los ojos cerrados y los eventos importantes tienen identidad sonora.

Fase 10 — Pulido

Objetivo

Preparar una versión mostrable.

Tareas

Ajustar cámara.

Corregir colisiones.

Afinar movimiento.

Afinar jefe.

Optimizar carga.

Corregir bugs.

Mejorar transiciones.

Reemplazar placeholders críticos.

Añadir controles.

Pantalla inicial.

Pantalla final.

Créditos.

Pruebas externas.

Resultado verificable

Una persona externa puede descargar o abrir la demo, jugarla y terminarla sin ayuda.

Fase 11 — Publicación y validación

Objetivo

Obtener evidencia para decidir el futuro.

Tareas

Publicar una versión web.

Preparar capturas.

Preparar video corto.

Crear formulario de feedback.

Observar partidas.

Registrar problemas.

Evaluar interés.

Decidir si continuar, ampliar o migrar.

Métricas cualitativas

¿Quieren saber más?

¿Comprenden el misterio?

¿Recuerdan la revelación?

¿El movimiento resulta agradable?

¿El jefe frustra?

¿El arte tiene identidad?

¿La duración es adecuada?

Primer bloque de trabajo recomendado

Confirmar build.

Revisar plantilla.

Crear DemoScene.

Crear jugador rectangular.

Crear suelo.

Implementar caminar.

Implementar salto.

Implementar cámara.

Ajustar valores.

Revisar cambios pequeños antes de continuar.

No avanzar al ataque hasta que el controlador sea estable.
