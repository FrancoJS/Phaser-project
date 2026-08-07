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

Crear primer commit.

Configurar repositorio remoto privado si corresponde.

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

Crear plataformas.

Colocar enemigos.

Crear puerta y cámara del científico temporales.

Crear zonas de activación.

Implementar cambio de ritmo.

Marcar arena del jefe.

Crear revelación final con formas provisionales.

Medir duración.

Resultado verificable

La demo puede recorrerse de principio a fin en 10 a 15 minutos usando arte temporal.

Fase 5 — Narrativa interactiva

Objetivo

Integrar la primera prueba de la humanidad.

Tareas

Diseñar grabación.

Activación.

Texto o audio temporal.

Bloqueo controlado del jugador.

Reacción de la estructura.

Luces.

Alarmas.

Puertas.

Cambio del escenario.

Resultado verificable

El jugador comprende que encontró un vestigio humano y que su activación provocó una consecuencia.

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

Definir la identidad artística antes de producir todos los assets.

Tareas

En Krita:

Protagonista.

Primera sala.

Cámara del científico.

Enemigo.

Jefe.

Puerta.

Megaciudad.

En Aseprite:

Paleta provisional.

Mockup.

Protagonista temporal refinado.

Primer tile.

Primer prop.

Resultado verificable

Existe una pantalla representativa que comunica la dirección artística.

Fase 8 — Producción de arte

Objetivo

Reemplazar gradualmente el greybox.

Orden

Protagonista.

Plataformas y colisiones visibles.

Primera sala.

Enemigo.

Cámara del científico.

Efectos.

Jefe.

Puerta.

Megaciudad.

UI.

Resultado verificable

La demo mantiene gameplay estable mientras el arte temporal disminuye.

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

Crear commit pequeño.

No avanzar al ataque hasta que el controlador sea estable.
