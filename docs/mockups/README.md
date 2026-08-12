# Validación visual V1

## Entregable

- [Mockup a resolución lógica 640×360](visual-validation-v1-640x360.png)
- [Fuente de mayor resolución](visual-validation-v1.png)

Este material es una referencia estática de composición para la demo. No es arte final, no se carga desde Phaser y no define un tileset, una paleta definitiva, sprites o animaciones de producción.

## Qué valida esta primera versión

- La resolución lógica de `640×360` puede sostener un protagonista pequeño frente a una puerta industrial monumental.
- El plano jugable inferior se separa del fondo mediante valores oscuros, profundidad y vacío vertical.
- La silueta clara del explorador y el acento verdoso de la criatura guía ofrecen puntos de lectura en una escena predominantemente oscura.
- La puerta central y la figura del guardián a distancia sugieren una escala que supera al protagonista sin convertir la composición en una ilustración de jefe.

## Límites y resultado del gate G1

El mockup prueba encuadre, contraste, cantidad visible de escenario y sensación de insignificancia. No cierra el gate G1: la imagen generada no es una medición controlada de píxeles ni sustituye una prueba con el jugador real, la cámara y las distancias de salto.

Antes de decidir escala artística se necesitan dos variantes controladas sobre una captura del greybox:

- representación próxima a `32×48 px`;
- representación próxima a `40×56 px`;
- collider conceptual próximo a `22×40 px`, más estrecho que la silueta.

La comparación debe revisarse junto con movimiento, cámara y legibilidad jugable. Hasta entonces estos valores y la dirección de color son provisionales.

## Alcance preservado

No se incorporó el mockup a los assets del juego ni se modificó gameplay, colisiones, cámara, narrativa interactiva o producción artística.
