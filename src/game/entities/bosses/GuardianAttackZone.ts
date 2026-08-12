import { GameObjects, Scene } from 'phaser';

export class GuardianAttackZone extends GameObjects.Rectangle
{
    declare body: Phaser.Physics.Arcade.Body;

    private hitRegistered = false;
    private enabledUntil = Number.NEGATIVE_INFINITY;

    constructor (scene: Scene, width: number, height: number, color: number)
    {
        super(scene, 0, 0, width, height, color, 0.2);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body.setAllowGravity(false);
        this.body.enable = false;
        this.setDepth(3).setVisible(false);
    }

    telegraph (x: number, y: number): void
    {
        this.setPosition(x, y).setAlpha(0.22).setVisible(true);
    }

    activate (x: number, y: number, time: number, durationMs: number): void
    {
        this.hitRegistered = false;
        this.enabledUntil = time + durationMs;
        this.setPosition(x, y).setAlpha(0.52).setVisible(true);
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
