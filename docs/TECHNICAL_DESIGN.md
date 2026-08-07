Diseño técnico

1. Stack

Phaser.

TypeScript.

Vite.

npm.

Navegador como plataforma inicial.

Git para control de versiones.

No utilizar Angular, React ni otros frameworks de interfaz durante la demo.

2. Principios técnicos

Arquitectura sencilla.

Iteración rápida.

Pocas dependencias.

Configuración explícita.

Sistemas pequeños.

Datos separados de la lógica cuando sea útil.

Evitar abstracciones para necesidades futuras no comprobadas.

Priorizar un build estable y fácil de ejecutar.

3. Estructura recomendada

src/
├── game/
│ ├── config/
│ ├── entities/
│ │ ├── player/
│ │ ├── enemies/
│ │ └── bosses/
│ ├── scenes/
│ ├── systems/
│ ├── components/
│ ├── world/
│ ├── ui/
│ └── utils/
├── main.ts
└── style.css

public/
└── assets/
├── audio/
├── backgrounds/
├── effects/
├── enemies/
├── environment/
├── player/
├── tilesets/
└── ui/

No es obligatorio crear todas las carpetas inmediatamente. Deben aparecer cuando exista contenido real.

4. Escenas iniciales

La plantilla completa de Phaser puede contener escenas de ejemplo.

Estructura recomendada:

BootScene

Responsabilidad:

Configuración mínima.

Preparar datos necesarios antes de precarga.

Puede omitirse si no aporta valor.

PreloadScene

Responsabilidad:

Cargar assets.

Mostrar progreso simple.

Validar errores de carga.

MainMenuScene

Responsabilidad:

Iniciar la demo.

Mostrar controles.

Opciones mínimas.

Puede posponerse durante el greybox.

DemoScene

Responsabilidad:

Recorrido principal.

Jugador.

Enemigos.

Narrativa.

Jefe.

Transiciones internas.

Para una demo corta puede mantenerse una sola escena jugable, separando áreas mediante checkpoints y posiciones.

EndScene

Responsabilidad:

Mostrar cierre.

Permitir reiniciar.

Presentar créditos provisionales.

5. Física

Usar inicialmente el sistema de física incluido y configurado en el proyecto, preferentemente la opción más simple adecuada para plataformas.

Para el prototipo se necesitan:

Gravedad.

Colisión con plataformas.

Velocidad.

Detección de suelo.

Overlaps o colisiones para ataques.

Sensores o zonas de activación.

No adoptar una física compleja antes de validar el controlador.

6. Jugador

Responsabilidades:

Entrada.

Movimiento.

Salto.

Estado actual.

Ataque.

Daño.

Animaciones.

Señales o eventos.

Evitar que la escena contenga toda la lógica del jugador.

Máquina de estados provisional:

Idle.

Run.

Jump.

Fall.

Attack.

Hurt.

Dead.

Interact.

Agregar estados solo cuando sean necesarios.

7. Entrada

Crear una capa de entrada pequeña que permita:

Teclado.

Mando en el futuro.

Remapeo posterior.

No construir un sistema completo de configuración de controles durante el greybox.

8. Combate

Separar conceptualmente:

Hitbox: área que causa daño.

Hurtbox: área que recibe daño.

Estadísticas mínimas.

Invulnerabilidad.

Retroceso.

Eventos de impacto.

El daño puede representarse inicialmente con interfaces o tipos simples.

9. Enemigos

Usar una base mínima compartida solo cuando exista más de un enemigo real.

Cada enemigo puede contener:

Configuración.

Estado.

Detección.

Ataques.

Animaciones.

Vida.

Evitar crear un framework genérico de IA antes de implementar el primer enemigo.

10. Jefe

El jefe puede ser una entidad especializada.

Necesita:

Máquina de estados.

Selector de ataques.

Condiciones de transición.

Vida.

Reacción al daño.

Eventos de inicio y muerte.

No crear un sistema universal de jefes.

11. Mapas

Primera etapa

Construir la sala greybox directamente con objetos simples o datos pequeños.

Segunda etapa

Evaluar Tiled cuando:

Existan varias salas.

Pintar tiles manualmente en código sea lento.

Se necesiten capas de colisión.

Se requiera colocar entidades visualmente.

No introducir Tiled únicamente porque es una herramienta habitual.

12. Configuración

Centralizar constantes que necesiten iteración frecuente:

Resolución.

Gravedad.

Velocidad.

Salto.

Vida.

Daño.

Cámara.

Escala.

Debug.

No convertir toda constante en un archivo separado.

13. Eventos

Usar eventos o callbacks para desacoplar:

Cambio de vida.

Muerte.

Activación de grabación.

Inicio del jefe.

Fin del jefe.

Revelación final.

Evitar un bus global complejo si eventos locales son suficientes.

14. Audio

Separar:

Música.

Ambiente.

Efectos.

Voces o grabaciones.

Durante el prototipo usar placeholders con licencia adecuada o creados para pruebas.

15. UI

UI mínima:

Vida.

Indicador de interacción.

Texto de grabación.

Pantalla de pausa.

Pantalla final.

No implementar inventario ni menús complejos.

16. Guardado y checkpoint

Para la demo:

Un checkpoint antes del jefe.

Reinicio de escena o restauración desde estado simple.

No es necesario guardar en servidor.

Local storage es opcional y puede posponerse.

17. Debug

Incluir un modo de desarrollo que pueda mostrar:

Hitboxes.

Hurtboxes.

Colisiones.

Velocidad.

Estado del jugador.

Estado del enemigo.

FPS.

Posición.

Debe poder desactivarse en producción.

18. Pruebas

Unitarias

Adecuadas para:

Cálculos de daño.

Selección de ataques.

Transiciones de estado.

Configuración.

Funciones puras.

Reglas de vida.

Manuales

Necesarias para:

Sensación de movimiento.

Cámara.

Colisiones.

Animación.

Combate.

Ritmo.

Jefe.

Narrativa.

Cada tarea de gameplay debe incluir pasos de prueba manual.

19. Rendimiento

Para la demo:

Reutilizar objetos cuando exista una necesidad real.

Evitar crear partículas ilimitadas.

Limitar capas de parallax.

Optimizar spritesheets.

Cargar únicamente los assets necesarios.

Probar en navegadores de escritorio.

No optimizar prematuramente.

20. Build y despliegue

Comandos mínimos:

npm run dev
npm run build

Antes de cada entrega:

Build exitoso.

Sin errores críticos en consola.

Verificación en navegador.

Recorrido completo.

Assets cargados.

Reinicio funcional.
