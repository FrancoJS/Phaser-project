# Secuencia de apertura

## Propósito

La primera parte de la demo presenta al protagonista, su comunidad y el exterior de la nave antes del encuentro con la criatura. Debe establecer tres contrastes: escala frente a insignificancia, refugio frente a exterior hostil y memoria humana frente a una historia perdida.

Esta secuencia comprende desde el precipicio occidental hasta el puente situado después de la salida oriental de la comunidad.

## Decisiones tomadas

- El protagonista es un explorador perteneciente a una comunidad humana aislada.
- La comunidad vive en condiciones estables: tiene vegetación, habitantes, trabajo cotidiano y un cielo artificial.
- El aire exterior no es respirable y ambas entradas utilizan espacios de despresurización.
- La apertura comienza en silencio, fuera de la comunidad.
- El protagonista está sentado al borde de un precipicio, orientado hacia la izquierda y con los pies suspendidos sobre el vacío.
- Al recuperar el control se levanta mediante una animación contextual.
- No puede avanzar hacia la izquierda debido al precipicio; el camino se encuentra detrás de él, hacia la derecha.
- La puerta occidental conduce, mediante una esclusa, al interior de la comunidad.
- El jugador atraviesa la comunidad y puede observar habitantes trabajando, vegetación y la proyección del cielo.
- En la salida oriental debían esperarlo sus compañeros, pero ya se marcharon.
- La salida oriental conduce a un puente transitable suspendido sobre la megastructura.
- Desde el puente se observan estructuras gigantes, construcciones absurdas y formas monumentales o estatuas.
- Después del puente, al buscar a sus compañeros, el protagonista encontrará a la criatura que más adelante lo conducirá hasta el guardián.
- La criatura, el guardián y el combate quedan fuera de este primer bloque de implementación.

## Recorrido

### 1. Precipicio occidental

La cámara presenta al protagonista sentado frente a un vacío inconmensurable. El fondo contiene arquitectura industrial que continúa más allá de la visión: plataformas sin destino evidente, estructuras verticales, puentes absurdos, conductos y volúmenes difíciles de atribuir a constructores humanos.

El jugador obtiene control después de una pausa breve. La primera acción direccional provoca que el protagonista se levante. El precipicio comunica el límite izquierdo sin recurrir a una pared invisible.

### 2. Esclusa occidental

La puerta situada a la derecha conduce a una cámara breve de despresurización. La secuencia comunica que el exterior no es respirable mediante cierre de puerta, cambio de luces, regulación de presión y apertura hacia el hábitat.

### 3. Comunidad

El espacio es grande, pero cerrado. La arquitectura antigua fue adaptada para viviendas, cultivos, talleres y circulación humana. El cielo proyectado ofrece una interpretación heredada de la Tierra, aunque la estructura que lo produce permanece parcialmente visible.

El recorrido principal avanza de izquierda a derecha. Deben existir habitantes ambientales y una cantidad pequeña de conversaciones opcionales, sin misiones, comercio ni árboles de diálogo.

### 4. Punto de encuentro vacío

En el extremo oriental, el protagonista descubre que sus compañeros salieron antes. La ausencia debe comunicarse mediante evidencia ambiental y, si se aprueba, un mensaje breve.

### 5. Esclusa oriental

La segunda esclusa devuelve al protagonista al exterior. La transición recupera el silencio, el equipo respiratorio y la iluminación fría.

### 6. Puente oriental

El puente funciona como umbral entre hogar y aventura. Es estrecho, vulnerable y transitable. El fondo muestra arquitectura monstruosa, estatuas o marcadores gigantes y varios niveles de puentes cuya función resulta incomprensible.

Al otro lado puede existir una primera señal de los compañeros. La criatura todavía no necesita aparecer en pantalla dentro de este bloque.

## Jugabilidad necesaria

- Movimiento lateral.
- Animación contextual de levantarse.
- Interacción con puertas y esclusas.
- Transiciones breves de presión.
- Conversaciones opcionales simples.
- Recorrido contemplativo por la comunidad.
- Movimiento y, como máximo, saltos básicos en el puente.
- Inspección de una evidencia ambiental al final.

No requiere combate, enemigos, jefe, checkpoint ni IA de acompañante.

## Presupuesto provisional

La apertura puede consumir entre tres y cuatro minutos. Este valor es un presupuesto de prueba, no una duración rígida. Su incorporación obliga a volver a medir el recorrido completo para conservar el objetivo principal de 10 a 15 minutos.

## Preguntas abiertas

- Nombre y relación personal exacta de la exploradora veterana y el explorador joven.
- Nombre definitivo de la comunidad.
- Momento y forma exactos de la primera aparición de la criatura.

## Implementación jugable actual

- La apertura ocupa `8.640 px` antes del prólogo existente.
- El protagonista comienza sentado, se levanta con la primera dirección y rechaza el borde izquierdo sin morir.
- La comunidad contiene tres NPC interactivos —cultivadora, técnico y vigía— y cuatro habitantes ambientales, representados de forma neutral durante el reset.
- La comunidad cree vivir en una parte deteriorada de la Tierra; el cielo funciona, pero muestra costuras y proyectores.
- Los compañeros son una exploradora veterana y un explorador joven que salieron por un movimiento capaz de abrir rutas selladas.
- El vigía y el registro de salida comunican su partida y habilitan la esclusa oriental.
- Las dos esclusas regulan presión y alternan automáticamente el casco.
- El puente es contemplativo, no requiere saltos y termina en dos rastros humanos y una marca no humana.
- Ataque y HUD permanecen bloqueados hasta inspeccionar la evidencia.
- El audio es procedural, diegético y no utiliza música ni archivos externos.
- El contenido posterior se desplaza mediante `routeOffsetX` y conserva su progresión previa.

La duración objetivo es `2:45–3:15` por la ruta directa y hasta aproximadamente `3:45` hablando con todos. Sigue pendiente certificarla mediante cinco playtests externos.

## Conceptos visuales históricos

- [Precipicio occidental V2](concepts/opening/01-precipice-v2.png)
- [Comunidad](concepts/opening/02-community.png)
- [Puente oriental](concepts/opening/03-east-bridge.png)

Son imágenes de concepto, no fondos definitivos ni assets cargados por Phaser. Tras el reset artístico no definen automáticamente la producción V2.
