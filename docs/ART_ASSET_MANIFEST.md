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

- Animaciones cuadro a cuadro del contenido posterior a la apertura.
- Variantes de daño o destrucción que no dependan únicamente de tint.
- Efectos pixel art para ataque, pulso, carga, impactos y rescate.
- Revisión jugable externa de contraste en todos los tramos del recorrido.

## Apertura jugable V1

### Fondos pixel art

| Asset | Archivo | Tamaño | Función |
|---|---|---:|---|
| Comunidad | `public/assets/opening/backgrounds/community.png` | `640×360` | Hábitat, vegetación, talleres y cielo artificial |
| Puente oriental | `public/assets/opening/backgrounds/east-bridge.png` | `640×360` | Puente contemplativo y arquitectura monumental |

Los tres estudios del precipicio se conservan como material de producción, pero están retirados de la integración directa mientras se valida una composición sin cortes entre capas. El runtime usa temporalmente un fondo geométrico sobrio por profundidad y una pasarela modular clara.

| Plano conservado | Archivo | Tamaño | Uso futuro previsto |
|---|---|---:|---:|
| Pozo lejano | `public/assets/opening/precipice/far.png` | `640×360` | Fondo lejano |
| Arquitectura intermedia | `public/assets/opening/precipice/mid.png` | `640×360`, alpha | Fondo medio |
| Plataforma y muro cercano | `public/assets/opening/precipice/foreground.png` | `960×360`, alpha | Plano cercano |

El plano jugable conserva colliders invisibles separados del arte. El spritesheet del protagonista no fue regenerado durante esta corrección.

Los tres fondos se generaron con ImageGen en modo integrado y después se adaptaron localmente a `640×360`, paleta reducida y clusters `2×2` sin antialiasing.

Prompts finales resumidos:

- Precipicio lejano: pozo vertical aparentemente infinito, grandes masas laterales, puentes distantes, luz atmosférica fría y espacio negativo central.
- Precipicio intermedio: soportes, tuberías y pasarelas aisladas sobre chroma uniforme, siempre por debajo del contraste del plano jugable.
- Precipicio cercano: plataforma quebrada continua y muro monumental con esclusa sobre chroma uniforme; espacio limpio para la silueta del personaje.
- Comunidad: hábitat industrial adaptado con viviendas, cultivos, agua, taller, ropa y cielo azul proyectado con costuras visibles; sin personajes.
- Puente: puente metálico continuo, monumentos industriales abstractos, maquinaria suspendida y profundidad azul fría; sin personajes ni huellas.

Los conceptos se usaron como referencias de composición, paleta y atmósfera, no como imágenes para copiar literalmente.

### Sprites y módulos

| Asset | Archivo | Tamaño | Contenido |
|---|---|---:|---|
| Personajes | `public/assets/opening/characters/opening-characters.png` | `480×640` | Protagonista exterior/interior, estados contextuales, 3 NPC y 4 habitantes ambientales |
| Cámara de esclusa | `public/assets/opening/environment/airlock-chamber-v2.png` | `320×180` | Sala de transición con inyector de desintoxicación y luces térmicas |
| Puerta de esclusa | `public/assets/opening/environment/airlock-door-v2.png` | `512×160` | 8 frames de apertura y cierre para puerta exterior e interior |
| Vapor de desintoxicación | `public/assets/opening/environment/airlock-vapor-v2.png` | `768×128` | 6 frames de vapor denso bajo el inyector central |
| Panel | `public/assets/opening/environment/interaction-panel.png` | `32×32` | Panel interactivo |
| Evidencia | `public/assets/opening/environment/trail-evidence.png` | `64×32` | Rastros humanos y marca no humana |

Los sprites modulares son pixel art original generado localmente sobre cuadrícula y mantienen el collider `22×40` separado de la silueta visual.

La esclusa occidental y la oriental usan una transición visual aislada: la puerta del mundo se retira, el explorador entra en una cámara a pantalla completa, recibe vapor de desintoxicación, cambia el equipo respiratorio y reaparece al otro lado. La separación evita que la cámara o Arcade Physics expongan huecos entre escenarios durante la transición. La futura versión con puertas físicas solo se retomará después de validar una composición de referencia completa.
