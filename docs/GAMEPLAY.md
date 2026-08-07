Diseño de gameplay

1. Objetivo

La demo debe validar una base de metroidvania lateral sin intentar construir todos los sistemas del juego final.

El gameplay debe apoyar la atmósfera y permitir que el jugador explore, combata y descubra información.

2. Prioridad de prototipado

Orden recomendado:

Caminar.

Saltar.

Caer y aterrizar.

Colisiones.

Cámara.

Ataque básico.

Reacción al impacto.

Enemigo simple.

Daño y muerte.

Interacción narrativa.

Jefe.

Pulido.

No diseñar combos complejos antes de que caminar y saltar se sientan bien.

3. Movimiento

Debe sentirse:

Preciso.

Responsivo.

Con peso moderado.

Apropiado para exploración y combate.

Variables que deben probarse:

Velocidad máxima.

Aceleración.

Frenado.

Control aéreo.

Fuerza del salto.

Gravedad.

Altura variable del salto.

Tiempo de tolerancia al abandonar una plataforma.

Buffer de salto.

Tiempo de giro.

Animaciones de aterrizaje.

Funciones recomendadas para probar:

Coyote time.

Jump buffer.

Salto de altura variable.

Pequeña asistencia en bordes si fuera necesaria.

No asumir que todas deben permanecer.

4. Cámara

Debe:

Seguir al protagonista sin marear.

Mostrar suficiente espacio hacia la dirección de avance.

Ayudar a leer plataformas.

Alejarse o cambiar de composición en revelaciones.

Evitar que el jugador quede pegado al borde de la pantalla.

5. Combate

El combate provisional necesita únicamente:

Ataque básico.

Hitbox.

Hurtbox.

Daño.

Retroceso moderado.

Invulnerabilidad breve.

Reacción visual.

Sonido de impacto.

Muerte.

El arma principal todavía no está definida.

Alternativas para prototipar:

Arma corta y pesada

Ventajas:

Impacto.

Coherencia con el tono industrial.

Animaciones expresivas.

Riesgos:

Alcance limitado.

Combate más lento.

Arma larga improvisada

Ventajas:

Buen control de distancia.

Silueta clara.

Puede relacionarse con herramientas del mundo.

Riesgos:

Animaciones más complejas.

Puede parecer demasiado heroica.

Dispositivo humano recuperado

Ventajas:

Relación directa con el lore.

Permite ataques no tradicionales.

Puede evolucionar en el futuro.

Riesgos:

Exige definir tecnología y funcionamiento demasiado pronto.

Para la primera implementación puede usarse un ataque temporal sin decidir el arma definitiva.

6. Esquiva, bloqueo y parry

No se deben implementar todos.

Elegir como máximo una opción para la demo, solo después de probar el ataque básico.

Esquiva corta

Fácil de comprender.

Útil para jefe.

Riesgo de convertirse en un dash genérico.

Bloqueo

Refuerza peso.

Reduce movilidad.

Necesita claridad de daño y resistencia.

Parry

Puede dar profundidad.

Aumenta el costo de animaciones y balance.

No es necesario para validar la demo.

7. Vida y curación

Para el prototipo:

Barra simple de vida.

Cantidad reducida de puntos o segmentos.

Reinicio rápido.

Checkpoint cercano al jefe.

Curación:

Opcional.

Si existe, debe ser limitada y fácil de entender.

No implementar recursos complejos.

8. Enemigo básico

Primer enemigo recomendado:

Una figura humanoide fusionada con una herramienta o máquina industrial.

Comportamientos:

Estado inactivo.

Detectar al jugador.

Acercarse.

Preparar ataque.

Atacar.

Recuperarse.

Recibir daño.

Morir.

Debe enseñar al jugador a:

Leer una animación.

Mantener distancia.

Atacar después de una apertura.

Evitar recibir daño.

9. Segundo enemigo opcional

Solo agregar si mejora el ritmo.

Debe complementar al primero.

Opciones:

Enemigo fijo que dispara o activa maquinaria.

Unidad pequeña y rápida.

Sistema ambiental hostil.

Máquina suspendida que obliga a moverse.

No agregar otro humanoide con comportamiento casi idéntico.

10. Jefe o minijefe

Debe funcionar como examen de lo aprendido.

Requisitos:

Dos o tres ataques.

Patrones legibles.

Arena simple.

Duración corta.

Introducción visual.

Reacción clara al daño.

Relación con el escenario.

Checkpoint cercano.

Ejemplo de estructura:

Ataque 1

Golpe frontal industrial.

Enseña distancia y posición.

Ataque 2

Ataque de área o caída de componentes.

Enseña movimiento y lectura del escenario.

Ataque 3

Desplazamiento o carga.

Enseña salto, esquiva o reposicionamiento.

No implementar fases complejas. Una variación al bajar su vida es suficiente.

11. Exploración

La demo debe permitir:

Elegir un pequeño desvío.

Encontrar un detalle opcional.

Regresar a una sala modificada.

Usar el entorno para comprender el pasado.

Sentir que el recorrido pertenece a una estructura mayor.

No necesita un mapa interconectado completo.

12. Interacción narrativa

Interacción mínima:

Acercarse.

Mostrar indicador.

Activar.

Bloquear brevemente el movimiento si es necesario.

Reproducir audio, texto o animación.

Reactivar el control.

La grabación no debe detener el juego durante demasiado tiempo.

13. Habilidades metroidvania futuras

No se quieren depender únicamente de:

Doble salto.

Dash aéreo.

Gancho.

Escalada convencional.

Direcciones futuras:

Sincronizarse con infraestructura.

Percibir capas ocultas.

Reconfigurar máquinas.

Modificar gravedad local.

Activar materia biomecánica.

Acceder a recuerdos de sistemas.

Alterar el estado de una sala.

Controlar temporalmente mecanismos.

Estas ideas no forman parte obligatoria de la demo.

14. Sensación de impacto

Priorizar:

Pausa de impacto breve.

Retroceso.

Destello o cambio visual.

Partículas discretas.

Sonido.

Sacudida de cámara moderada.

Animación de reacción.

Evitar efectos excesivos que rompan la atmósfera.

15. Controles provisionales

Teclado:

Movimiento: A/D o flechas.

Salto: espacio.

Ataque: tecla configurable.

Interacción: tecla configurable.

Pausa: Escape.

La compatibilidad con mando es deseable, pero puede implementarse después de estabilizar el prototipo.

16. Criterios de validación

El prototipo de movimiento está listo cuando:

El personaje responde de manera consistente.

Saltar entre plataformas resulta predecible.

No hay atascos frecuentes.

La cámara no interfiere.

Una persona externa puede moverse sin explicación.

El prototipo de combate está listo cuando:

El jugador entiende cuándo impacta.

El enemigo comunica sus ataques.

Recibir daño se percibe claramente.

Derrotar al enemigo resulta satisfactorio.

No existen colisiones ambiguas graves.
