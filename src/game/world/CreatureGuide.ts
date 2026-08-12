import { GameObjects, Scene } from 'phaser';
import { PROLOGUE_TUNING } from '../config/gameplayTuning';

const CREATURE_GLOW_COLOR = 0x608e8b;

export class CreatureGuide
{
    private readonly core: GameObjects.Rectangle;
    private readonly glow: GameObjects.Rectangle;

    constructor (scene: Scene, x: number, y: number)
    {
        this.glow = scene.add.rectangle(x, y, 38, 20, CREATURE_GLOW_COLOR, 0.2).setDepth(1);
        this.core = scene.add.rectangle(x, y, 24, 18, CREATURE_GLOW_COLOR).setDepth(2);
    }

    update (time: number): void
    {
        const pulse = (Math.sin((time / PROLOGUE_TUNING.creaturePulsePeriodMs) * Math.PI * 2) + 1) / 2;

        this.glow.setAlpha(0.14 + (pulse * 0.3)).setScale(0.9 + (pulse * 0.35), 1);
        this.core.setAlpha(0.72 + (pulse * 0.28));
    }

    moveTo (x: number, y: number): void
    {
        this.glow.setPosition(x, y);
        this.core.setPosition(x, y);
    }

    hide (): void
    {
        this.glow.setVisible(false);
        this.core.setVisible(false);
    }
}
