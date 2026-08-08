import { GameObjects, Scene } from 'phaser';
import { DamageDirection, DamagePayload } from '../combat/Damage';
import { COMBAT_TUNING } from '../config/gameplayTuning';

const TARGET_COLOR = 0xa34a4a;
const TARGET_HIT_COLOR = 0xffc26b;
const TARGET_DISABLED_COLOR = 0x3b3030;

export class CombatTarget extends GameObjects.Rectangle
{
    declare body: Phaser.Physics.Arcade.Body;

    private healthValue: number = COMBAT_TUNING.targetMaxHealth;
    private defeated = false;

    constructor (scene: Scene, x: number, y: number)
    {
        super(scene, x, y, 42, 60, TARGET_COLOR);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body
            .setAllowGravity(false)
            .setImmovable(true);
        this.setDepth(2);
    }

    takeDamage (amount: number): boolean
    {
        if (this.defeated)
        {
            return false;
        }

        this.healthValue = Math.max(0, this.healthValue - amount);
        this.setFillStyle(TARGET_HIT_COLOR);

        if (this.healthValue === 0)
        {
            this.defeat();
            return true;
        }

        this.scene.time.delayedCall(COMBAT_TUNING.targetHitFlashMs, () => {
            if (!this.defeated)
            {
                this.setFillStyle(TARGET_COLOR);
            }
        });

        return true;
    }

    createContactDamage (direction: DamageDirection): DamagePayload
    {
        return {
            amount: COMBAT_TUNING.targetContactDamage,
            direction,
            knockbackX: COMBAT_TUNING.hurtKnockbackX,
            knockbackY: COMBAT_TUNING.hurtKnockbackY
        };
    }

    get health (): number
    {
        return this.healthValue;
    }

    private defeat (): void
    {
        this.defeated = true;
        this.body.enable = false;
        this.setFillStyle(TARGET_DISABLED_COLOR);

        this.scene.time.delayedCall(COMBAT_TUNING.targetRespawnMs, () => {
            this.healthValue = COMBAT_TUNING.targetMaxHealth;
            this.defeated = false;
            this.body.enable = true;
            this.body.updateFromGameObject();
            this.setFillStyle(TARGET_COLOR);
        });
    }
}
