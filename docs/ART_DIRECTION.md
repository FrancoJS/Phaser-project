# Dirección artística

## Estado actual

La dirección conceptual del proyecto se conserva: ciencia ficción industrial, horror cósmico, megastructuras, biomecánica, escala extrema, decadencia y belleza. La comunidad humana debe contrastar conceptualmente con el exterior hostil y el pixel art sigue siendo la dirección final prevista.

La ejecución visual integrada V1 está obsoleta y fue retirada del runtime. La demo vuelve a greybox neutral para conservar y validar movimiento, cámara, recorrido, combate y narrativa ambiental sin fijar una nueva interpretación visual.

No están definidos todavía la paleta, tileset, arquitectura definitiva, diseño del protagonista, NPC, enemigos, guardián, iluminación, tamaño de módulos ni efectos finales.

## Principios que se conservan

- La cámara es lateral y el protagonista debe sentirse pequeño frente al mundo.
- La dirección final será pixel art, pero no se producirá arte final antes de validar su función en juego.
- Las referencias se usan para cualidades abstractas; no se copian personajes, iconografía, composiciones, escenarios ni assets.
- Krita se utilizará para bocetos y mockups; Aseprite para sprites y animaciones cuando corresponda.

## Nuevo flujo de producción visual

La nueva etapa seguirá este orden:

**concepto aprobado → análisis de composición → separación por profundidad → definición de módulos/assets → producción → integración Phaser → animación ambiental → validación en juego**

No se usará el flujo **prompt → imagen completa 640×360 → background de Phaser**.

Las imágenes de concepto no son assets jugables por defecto. Su propósito es definir composición, arquitectura, escala, iluminación, atmósfera, materiales y lenguaje visual. Un concepto solo puede integrarse directamente si se decide explícitamente después de analizar su función jugable.

Los escenarios jugables deben diseñarse pensando en profundidad y composición lateral. Cuando corresponda, deben poder separarse conceptualmente en fondo lejano, arquitectura intermedia, plano jugable y foreground. El número concreto de capas y sus factores de parallax se decidirán por escena y no deben inventarse durante este reset.

Ninguna ilustración panorámica generada debe convertirse automáticamente en un único fondo estático que contenga toda la escena jugable.

## Greybox actual

La resolución lógica provisional se mantiene en `640×360`. Los colliders, plataformas y elementos interactivos conservan sus dimensiones y posiciones actuales, pero se muestran mediante primitivas Phaser de color neutro. Estas representaciones no son propuestas artísticas ni assets de producción.

## Próxima fase

La primera producción visual futura cubrirá el tramo desde el precipicio occidental hasta el puente oriental únicamente después de recibir conceptos aprobados. Hasta entonces, ese tramo permanece en greybox funcional.

Los conceptos en `docs/concepts/opening/` y los mockups en `docs/mockups/` se conservan como documentación histórica y de referencia; no están cargados por Phaser ni constituyen una aprobación para producción V2.
