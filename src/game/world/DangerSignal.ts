import { GameObjects, Scene } from 'phaser';
import { DANGER_SIGNAL_TUNING } from '../config/gameplayTuning';

const SIGNAL_DORMANT_COLOR = 0x452f34;
const SIGNAL_ACTIVE_COLOR = 0xdd5b4f;
const SIGNAL_PULSE_COLOR = 0xff8066;

export class DangerSignal
{
    private readonly visual: GameObjects.Image;
    private readonly warningLamp: GameObjects.Rectangle;
    private readonly pulse: GameObjects.Rectangle;
    private readonly activationX: number;
    private activated = false;

    constructor (scene: Scene, x: number, y: number)
    {
        this.visual = scene.add.image(x, y, 'environment-danger-signal')
            .setDepth(1)
            .setTint(0x65707a)
            .setAlpha(0.72);
        this.warningLamp = scene.add.rectangle(x, y - 48, 10, 10, SIGNAL_DORMANT_COLOR).setDepth(1);
        this.pulse = scene.add.rectangle(x, y - 48, 90, 4, SIGNAL_PULSE_COLOR, 0).setDepth(0);
        this.activationX = x + DANGER_SIGNAL_TUNING.activationOffsetX;
    }

    update (time: number, playerX: number): void
    {
        if (!this.activated && playerX >= this.activationX)
        {
            this.activated = true;
        }

        if (!this.activated)
        {
            return;
        }

        const phase = (Math.sin((time / DANGER_SIGNAL_TUNING.pulsePeriodMs) * Math.PI * 2) + 1) / 2;

        this.visual.clearTint().setAlpha(0.82 + (phase * 0.18));
        this.warningLamp.setFillStyle(SIGNAL_ACTIVE_COLOR).setAlpha(0.55 + (phase * 0.45));
        this.pulse.setAlpha(0.08 + (phase * 0.35)).setScale(1 + phase, 1);
    }

    get isActivated (): boolean
    {
        return this.activated;
    }
}
