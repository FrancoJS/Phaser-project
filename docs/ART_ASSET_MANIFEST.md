# Manifiesto de assets visuales V1

## Alcance

Esta pasada reemplaza las representaciones visibles del greybox actual sin cambiar gameplay. Los PNG fueron creados con la generación de imágenes integrada de Codex, usando como única referencia visual el mockup aprobado del propio proyecto. No se añadieron paquetes ni assets de terceros.

## Assets integrados

| Uso | Archivo | Tamaño lógico |
|---|---|---:|
| Fondo de acceso y exploración | `public/assets/backgrounds/access-corridor.png` | `640×360` |
| Fondo de arena | `public/assets/backgrounds/guardian-chamber.png` | `640×360` |
| Revelación final | `public/assets/backgrounds/megastructure-reveal.png` | `640×360` |
| Protagonista | `public/assets/player/explorer-idle.png` | `36×52` |
| Trabajador fusionado | `public/assets/enemies/fused-worker.png` | `46×64` |
| Guardián de vigilancia | `public/assets/bosses/vigilance-guardian.png` | `140×180` |
| Criatura abrepuertas | `public/assets/creatures/door-creature.png` | `24×18` |
| Plataforma modular | `public/assets/environment/catwalk-tile.png` | `64×24` |
| Puerta de seguridad | `public/assets/environment/security-gate.png` | `32×160` |
| Señal de peligro | `public/assets/environment/danger-signal.png` | `48×108` |
| Checkpoint | `public/assets/environment/checkpoint-relay.png` | `34×130` |

## Prompt set final

Todos los prompts compartieron estas restricciones: pixel art original de vista lateral, clusters deliberados, bordes duros, sin antialiasing, sin texto, marcas de agua ni composiciones reconocibles de las referencias conceptuales.

- Protagonista: explorador humano con traje industrial desgastado, silueta clara y herramienta neutral sin definir arma.
- Enemigo: trabajador de mantenimiento fusionado asimétricamente con una herramienta industrial, inquietante pero no gore.
- Guardián: aparato ancestral de vigilancia y contención, torso de losa, sensor rojo y brazo de golpe legible.
- Criatura: organismo-máquina pequeño y protector, caparazón cerámico y núcleo menta, no mascota humanoide.
- Acceso: corredor de emergencia abandonado con paneles, tuberías, pozos y plano jugable despejado.
- Arena: cámara monumental simétrica de vigilancia con gran puerta sellada y espacio central para el combate.
- Revelación: redes de puentes y costillas industriales perdiéndose en niebla frente a una puerta de escala extrema.
- Props: pasarela repetible, compuerta vertical, alarma roja y relé de emergencia cian dentro de la misma paleta.

Los recortes se generaron sobre chroma uniforme, se limpiaron localmente y se redujeron con nearest-neighbor. Los fondos se exportaron a la resolución lógica exacta `640×360`.

## Pendiente

- Spritesheets y animaciones cuadro a cuadro.
- Variantes de daño o destrucción que no dependan únicamente de tint.
- Efectos pixel art para ataque, pulso, carga, impactos y rescate.
- Revisión jugable externa de contraste en todos los tramos del recorrido.
