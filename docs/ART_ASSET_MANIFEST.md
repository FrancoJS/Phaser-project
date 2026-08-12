# Manifiesto de assets visuales

## Estado del reset artístico — 2026-08-12

La integración visual/artística V1 fue retirada del runtime. La demo usa ahora placeholders geométricos neutrales generados con primitivas de Phaser. No hay PNG ni spritesheets artísticos cargados desde `public/assets`.

## Assets V1 retirados

Se eliminaron del árbol activo los fondos de acceso, arena y revelación; el protagonista, trabajador fusionado, guardián y criatura; plataformas, puertas, señales y checkpoint; y todo el set de la apertura (fondos, planos del precipicio, personajes, esclusas, vapor, paneles y evidencia).

Git conserva el historial de estos archivos. Los conceptos y mockups de documentación se mantienen porque no eran assets de runtime y conservan valor histórico; no deben reutilizarse automáticamente como referencia de producción V2.

## Estado del runtime

| Elemento | Presentación provisional |
|---|---|
| Personajes, enemigo, criatura y guardián | Rectángulos neutrales con cambios de color de estado. |
| Plataformas, puertas y checkpoint | Rectángulos geométricos. |
| Fondos y revelación | Campos de color neutros, sin composición artística. |
| Esclusas, habitantes y evidencia | Primitivas simples; se conserva su lógica. |

## Próxima etapa

Antes de producir V2 se seguirá: **concepto aprobado → análisis de composición → separación por profundidad → definición de módulos/assets → producción → integración Phaser → animación ambiental → validación en juego**.

Las imágenes de concepto no son assets jugables por defecto. Solo podrán integrarse tras una decisión explícita basada en su función jugable. No se usarán ilustraciones panorámicas generadas como fondos estáticos únicos por defecto.
