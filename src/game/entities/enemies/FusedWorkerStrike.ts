import { GameObjects, Scene } from 'phaser';
import { FUSED_WORKER_TUNING } from '../../config/gameplayTuning';

export class FusedWorkerStrike extends GameObjects.Rectangle
{
    declare body: Phaser.Physics.Arcade.Body;

    private hitRegistered = false;
    private enabledUntil = Number.NEGATIVE_INFINITY;

    constructor (scene: Scene)
    {
        super(
            scene,
            0,
            0,
            FUSED_WORKER_TUNING.strikeWidth,
            FUSED_WORKER_TUNING.strikeHeight,
            0xf58b6a,
            0.45
        );

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body.setAllowGravity(false);
        this.body.enable = false;
        this.setDepth(3).setVisible(false);
    }

    activate (x: number, y: number, time: number): void
    {
        this.hitRegistered = false;
        this.enabledUntil = time + FUSED_WORKER_TUNING.attackMs;
        this.moveTo(x, y);
        this.setVisible(true);
        this.body.enable = true;
        this.body.updateFromGameObject();
    }

    update (time: number): void
    {
        if (this.isEnabled && time >= this.enabledUntil)
        {
            this.deactivate();
        }
    }

    moveTo (x: number, y: number): void
    {
        this.setPosition(x, y);

        if (this.body.enable)
        {
            this.body.updateFromGameObject();
        }
    }

    consumeHit (): boolean
    {
        if (!this.isEnabled || this.hitRegistered)
        {
            return false;
        }

        this.hitRegistered = true;
        return true;
    }

    deactivate (): void
    {
        this.body.enable = false;
        this.setVisible(false);
    }

    get isEnabled (): boolean
    {
        return this.body.enable;
    }
}
