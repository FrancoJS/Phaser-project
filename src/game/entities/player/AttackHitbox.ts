import { GameObjects, Scene } from 'phaser';
import { COMBAT_TUNING } from '../../config/gameplayTuning';

export class AttackHitbox extends GameObjects.Rectangle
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
            COMBAT_TUNING.attackWidth,
            COMBAT_TUNING.attackHeight,
            0xbfd9ff,
            0.55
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
        this.enabledUntil = time + COMBAT_TUNING.attackDurationMs;
        this.setPosition(x, y).setVisible(true);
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

    deactivate (): void
    {
        this.body.enable = false;
        this.setVisible(false);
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

    get isEnabled (): boolean
    {
        return this.body.enable;
    }
}
