import { GameObjects, Scene } from 'phaser';
import { DamageDirection, DamagePayload } from '../../combat/Damage';
import { FUSED_WORKER_TUNING } from '../../config/gameplayTuning';
import { FusedWorkerStrike } from './FusedWorkerStrike';

const WORKER_DORMANT_COLOR = 0x4c4c52;
const WORKER_ALERT_COLOR = 0x8b5b5d;
const WORKER_WINDUP_COLOR = 0xf0a05f;
const WORKER_HIT_COLOR = 0xffd27a;
const WORKER_DEFEATED_COLOR = 0x2b2529;
export type FusedWorkerState = 'inactive' | 'chase' | 'windup' | 'attack' | 'recover' | 'hit' | 'defeated';

export class FusedWorker extends GameObjects.Rectangle
{
    declare body: Phaser.Physics.Arcade.Body;

    private readonly visual: GameObjects.Rectangle;
    private readonly strikeHitboxValue: FusedWorkerStrike;
    private healthValue: number = FUSED_WORKER_TUNING.maxHealth;
    private stateEndsAt = Number.NEGATIVE_INFINITY;
    private facing: DamageDirection = -1;

    state: FusedWorkerState = 'inactive';

    constructor (scene: Scene, x: number, y: number)
    {
        super(
            scene,
            x,
            y,
            FUSED_WORKER_TUNING.visualWidth,
            FUSED_WORKER_TUNING.visualHeight,
            WORKER_DORMANT_COLOR
        );

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body
            .setSize(FUSED_WORKER_TUNING.colliderWidth, FUSED_WORKER_TUNING.colliderHeight)
            .setOffset(
                (FUSED_WORKER_TUNING.visualWidth - FUSED_WORKER_TUNING.colliderWidth) / 2,
                FUSED_WORKER_TUNING.visualHeight - FUSED_WORKER_TUNING.colliderHeight
            )
            .setMaxVelocity(FUSED_WORKER_TUNING.lungeSpeed, 700);
        this.setDepth(2).setAlpha(0);
        this.visual = scene.add.rectangle(x, y, FUSED_WORKER_TUNING.visualWidth, FUSED_WORKER_TUNING.visualHeight, WORKER_DORMANT_COLOR).setDepth(3);
        this.strikeHitboxValue = new FusedWorkerStrike(scene);
    }

    update (time: number, playerX: number, playerY: number): void
    {
        this.strikeHitboxValue.update(time);
        this.updateVisual();

        if (this.state === 'defeated')
        {
            return;
        }

        if (this.state === 'inactive')
        {
            if (Math.abs(playerX - this.x) <= FUSED_WORKER_TUNING.detectionRange)
            {
                this.state = 'chase';
                this.setFillStyle(WORKER_ALERT_COLOR);
            }

            return;
        }

        if (this.state === 'hit')
        {
            if (time >= this.stateEndsAt)
            {
                this.state = 'chase';
                this.setFillStyle(WORKER_ALERT_COLOR);
            }

            return;
        }

        if (this.state === 'windup')
        {
            if (time >= this.stateEndsAt)
            {
                this.startAttack(time);
            }

            return;
        }

        if (this.state === 'attack')
        {
            this.strikeHitboxValue.moveTo(
                this.x + (this.facing * FUSED_WORKER_TUNING.strikeOffsetX),
                this.y + 4
            );

            if (time >= this.stateEndsAt)
            {
                this.strikeHitboxValue.deactivate();
                this.body.setVelocityX(0);
                this.state = 'recover';
                this.stateEndsAt = time + FUSED_WORKER_TUNING.recoveryMs;
                this.setFillStyle(WORKER_ALERT_COLOR);
            }

            return;
        }

        if (this.state === 'recover')
        {
            if (time >= this.stateEndsAt)
            {
                this.state = 'chase';
            }

            return;
        }

        this.updateChase(time, playerX, playerY);
    }

    takeDamage (amount: number, time: number): boolean
    {
        if (this.state === 'defeated')
        {
            return false;
        }

        this.healthValue = Math.max(0, this.healthValue - amount);
        this.strikeHitboxValue.deactivate();

        if (this.healthValue === 0)
        {
            this.state = 'defeated';
            this.body.enable = false;
            this.body.setVelocity(0, 0);
            this.visual.setFillStyle(WORKER_DEFEATED_COLOR).setAlpha(0.72);
            return true;
        }

        this.state = 'hit';
        this.stateEndsAt = time + FUSED_WORKER_TUNING.hitReactionMs;
        this.body.setAccelerationX(0).setVelocityX(-this.facing * 80);
        this.setFillStyle(WORKER_HIT_COLOR);
        return true;
    }

    createAttackDamage (): DamagePayload
    {
        return {
            amount: FUSED_WORKER_TUNING.damage,
            direction: this.facing,
            knockbackX: FUSED_WORKER_TUNING.knockbackX,
            knockbackY: FUSED_WORKER_TUNING.knockbackY
        };
    }

    consumeAttackHit (): boolean
    {
        return this.state === 'attack' && this.strikeHitboxValue.consumeHit();
    }

    get strikeHitbox (): FusedWorkerStrike
    {
        return this.strikeHitboxValue;
    }

    get health (): number
    {
        return this.healthValue;
    }

    get isDefeated (): boolean
    {
        return this.state === 'defeated';
    }

    private updateChase (time: number, playerX: number, playerY: number): void
    {
        const horizontalDistance = playerX - this.x;
        const isInAttackPosition = Math.abs(horizontalDistance) <= FUSED_WORKER_TUNING.attackRange
            && Math.abs(playerY - this.y) <= FUSED_WORKER_TUNING.attackVerticalTolerance;

        if (isInAttackPosition)
        {
            this.facing = horizontalDistance < 0 ? -1 : 1;
            this.body.setAccelerationX(0).setVelocityX(0);
            this.state = 'windup';
            this.stateEndsAt = time + FUSED_WORKER_TUNING.windupMs;
            this.setFillStyle(WORKER_WINDUP_COLOR);
            return;
        }

        this.facing = horizontalDistance < 0 ? -1 : 1;
        this.body
            .setDragX(FUSED_WORKER_TUNING.moveDeceleration)
            .setAccelerationX(this.facing * FUSED_WORKER_TUNING.moveAcceleration);
    }

    private startAttack (time: number): void
    {
        this.state = 'attack';
        this.stateEndsAt = time + FUSED_WORKER_TUNING.attackMs;
        this.body.setAccelerationX(0).setVelocityX(this.facing * FUSED_WORKER_TUNING.lungeSpeed);
        this.strikeHitboxValue.activate(
            this.x + (this.facing * FUSED_WORKER_TUNING.strikeOffsetX),
            this.y + 4,
            time
        );
        this.setFillStyle(WORKER_WINDUP_COLOR);
    }

    private updateVisual (): void
    {
        this.visual
            .setPosition(Math.round(this.x), Math.round(this.y));

        if (this.state === 'windup' || this.state === 'attack')
        {
            this.visual.setFillStyle(WORKER_WINDUP_COLOR);
        }
        else if (this.state === 'hit')
        {
            this.visual.setFillStyle(WORKER_HIT_COLOR);
        }
        else if (this.state !== 'defeated')
        {
            this.visual.setFillStyle(this.state === 'inactive' ? WORKER_DORMANT_COLOR : WORKER_ALERT_COLOR)
                .setAlpha(this.state === 'inactive' ? 0.72 : 1);
        }
    }
}
