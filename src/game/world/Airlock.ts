import { GameObjects, Scene } from 'phaser';
import { Player, PressureGearState } from '../entities/player/Player';

export type AirlockState =
    | 'idle'
    | 'entering'
    | 'outerClosing'
    | 'pressurizing'
    | 'gearChange'
    | 'innerOpening'
    | 'complete';

export class Airlock
{
    private readonly prompt: GameObjects.Text;
    private readonly exteriorDoor: GameObjects.Image;
    private stateValue: AirlockState = 'idle';

    constructor (
        private readonly scene: Scene,
        readonly panelX: number,
        outerDoorX: number,
        _chamberX: number,
        _innerDoorX: number,
        private readonly exitX: number,
        y: number,
        private readonly targetGear: PressureGearState
    )
    {
        // Puerta estática en el mundo: el traslado ocurre en una capa fija para
        // que la cámara y la física nunca expongan huecos entre escenarios.
        this.exteriorDoor = scene.add.image(outerDoorX, y - 38, 'environment-security-gate')
            .setDepth(6)
            .setScale(1.45);
        scene.add.image(panelX, y + 34, 'opening-interaction-panel').setDepth(7);
        this.prompt = scene.add.text(panelX, y - 60, 'E', {
            color: '#d5e5df',
            backgroundColor: '#111a20',
            fontFamily: 'monospace',
            fontSize: '11px',
            padding: { x: 4, y: 2 }
        }).setOrigin(0.5).setDepth(10).setVisible(false);
    }

    updatePrompt (playerX: number, available: boolean): void
    {
        this.prompt.setVisible(available && this.stateValue === 'idle' && Math.abs(playerX - this.panelX) <= 58);
    }

    isInRange (playerX: number): boolean
    {
        return this.stateValue === 'idle' && Math.abs(playerX - this.panelX) <= 58;
    }

    activate (player: Player, onComplete: () => void): boolean
    {
        if (this.stateValue !== 'idle')
        {
            return false;
        }

        this.stateValue = 'entering';
        this.prompt.setVisible(false);
        this.exteriorDoor.setVisible(false);
        player.setControlMode('airlock', 'airlock');
        player.beginAirlockTransit();
        const transition = this.createTransitionVisual();

        this.scene.tweens.add({ targets: transition.backdrop, alpha: 1, duration: 220 });
        this.scene.time.delayedCall(280, () => {
            this.stateValue = 'outerClosing';
        });
        this.scene.time.delayedCall(1050, () => {
            this.stateValue = 'pressurizing';
            transition.vapor.setVisible(true).play('opening-vapor');
            this.scene.tweens.add({
                targets: transition.pressureLight,
                alpha: 0.2,
                duration: 280,
                yoyo: true,
                repeat: 3
            });
        });
        this.scene.time.delayedCall(2300, () => {
            this.stateValue = 'gearChange';
            player.setPressureGear(this.targetGear);
        });
        this.scene.time.delayedCall(3100, () => {
            this.stateValue = 'innerOpening';
            transition.vapor.setVisible(false);
        });
        this.scene.time.delayedCall(3480, () => {
            this.stateValue = 'complete';
            this.scene.tweens.add({
                targets: [transition.backdrop, transition.chamber, transition.explorer],
                alpha: 0,
                duration: 260,
                onComplete: () => {
                    transition.destroy();
                    player.completeAirlockTransit(this.exitX, player.y);
                    player.resumeExploration();
                    onComplete();
                }
            });
        });
        return true;
    }

    get state (): AirlockState
    {
        return this.stateValue;
    }

    private createTransitionVisual (): {
        backdrop: GameObjects.Rectangle;
        chamber: GameObjects.Image;
        pressureLight: GameObjects.Rectangle;
        vapor: GameObjects.Sprite;
        explorer: GameObjects.Image;
        destroy: () => void;
    }
    {
        const backdrop = this.scene.add.rectangle(320, 180, 640, 360, 0x05080b, 0)
            .setScrollFactor(0)
            .setDepth(100);
        const chamber = this.scene.add.image(320, 180, 'opening-airlock-chamber')
            .setDisplaySize(640, 360)
            .setScrollFactor(0)
            .setDepth(101);
        const pressureLight = this.scene.add.rectangle(320, 190, 520, 176, 0x9ac5d0, 0)
            .setScrollFactor(0)
            .setDepth(102);
        const vapor = this.scene.add.sprite(320, 162, 'opening-pressure-vapor', 0)
            .setScrollFactor(0)
            .setDepth(103)
            .setScale(1.8)
            .setVisible(false);
        const explorer = this.scene.add.image(232, 278, 'player-explorer')
            .setScrollFactor(0)
            .setDepth(104);

        // El explorador vuelve a verse durante la secuencia. Es una animación
        // visual aislada: no altera su cuerpo Arcade ni puede dejarlo bajo el mapa.
        this.scene.tweens.add({
            targets: explorer,
            x: 326,
            duration: 620,
            delay: 340,
            ease: 'Sine.easeInOut'
        });
        this.scene.tweens.add({
            targets: explorer,
            x: 416,
            duration: 420,
            delay: 2860,
            ease: 'Sine.easeInOut'
        });

        return {
            backdrop,
            chamber,
            pressureLight,
            vapor,
            explorer,
            destroy: () => {
                chamber.destroy();
                pressureLight.destroy();
                vapor.destroy();
                explorer.destroy();
                backdrop.destroy();
            }
        };
    }
}
