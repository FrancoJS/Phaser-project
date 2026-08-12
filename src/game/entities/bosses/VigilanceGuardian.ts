import { GameObjects, Scene } from 'phaser';
import { DamageDirection, DamagePayload } from '../../combat/Damage';
import { GUARDIAN_TUNING } from '../../config/gameplayTuning';
import { GuardianAttackZone } from './GuardianAttackZone';

const GUARDIAN_DORMANT_COLOR = 0x3a343c;
const GUARDIAN_ACTIVE_COLOR = 0x73545a;
const GUARDIAN_WINDUP_COLOR = 0xef9d62;
const GUARDIAN_HIT_COLOR = 0xffd57b;
const GUARDIAN_DISABLED_COLOR = 0x2b2930;
export type GuardianState =
    | 'dormant'
    | 'approach'
    | 'strikeWindup'
    | 'strike'
    | 'pulseWindup'
    | 'pulse'
    | 'chargeWindup'
    | 'charge'
    | 'recover'
    | 'hit'
    | 'disabled';

type GuardianAttack = 'strike' | 'pulse' | 'charge';

export class VigilanceGuardian extends GameObjects.Rectangle
{
    declare body: Phaser.Physics.Arcade.Body;

    private readonly visual: GameObjects.Rectangle;
    private readonly strikeZoneValue: GuardianAttackZone;
    private readonly pulseZoneValue: GuardianAttackZone;
    private readonly chargeZoneValue: GuardianAttackZone;
    private healthValue: number = GUARDIAN_TUNING.maxHealth;
    private stateEndsAt = Number.NEGATIVE_INFINITY;
    private facing: DamageDirection = -1;
    private attackIndex = 0;
    private pulseTargetX = 0;

    state: GuardianState = 'dormant';

    constructor (scene: Scene, x: number, y: number)
    {
        super(
            scene,
            x,
            y,
            GUARDIAN_TUNING.visualWidth,
            GUARDIAN_TUNING.visualHeight,
            GUARDIAN_DORMANT_COLOR
        );

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body
            .setSize(GUARDIAN_TUNING.colliderWidth, GUARDIAN_TUNING.colliderHeight)
            .setOffset(
                (GUARDIAN_TUNING.visualWidth - GUARDIAN_TUNING.colliderWidth) / 2,
                GUARDIAN_TUNING.visualHeight - GUARDIAN_TUNING.colliderHeight
            )
            .setMaxVelocity(GUARDIAN_TUNING.chargeSpeed, 700);
        this.body.enable = false;
        this.setDepth(2).setAlpha(0);
        this.visual = scene.add.rectangle(x, y, GUARDIAN_TUNING.visualWidth, GUARDIAN_TUNING.visualHeight, GUARDIAN_DORMANT_COLOR)
            .setDepth(3)
            .setAlpha(0.42);
        this.strikeZoneValue = new GuardianAttackZone(
            scene,
            GUARDIAN_TUNING.strikeWidth,
            GUARDIAN_TUNING.strikeHeight,
            0xf58b6a
        );
        this.pulseZoneValue = new GuardianAttackZone(
            scene,
            GUARDIAN_TUNING.pulseWidth,
            GUARDIAN_TUNING.pulseHeight,
            0xdd635c
        );
        this.chargeZoneValue = new GuardianAttackZone(
            scene,
            GUARDIAN_TUNING.chargeWidth,
            GUARDIAN_TUNING.chargeHeight,
            0xf0a05f
        );
    }

    activate (time: number): void
    {
        if (this.state !== 'dormant')
        {
            return;
        }

        this.body.enable = true;
        this.body.updateFromGameObject();
        this.state = 'approach';
        this.stateEndsAt = time + GUARDIAN_TUNING.approachMs;
        this.setFillStyle(GUARDIAN_ACTIVE_COLOR).setAlpha(0);
        this.updateVisual();
    }

    update (time: number, playerX: number): void
    {
        this.strikeZoneValue.update(time);
        this.pulseZoneValue.update(time);
        this.chargeZoneValue.update(time);
        this.updateVisual();

        if (this.state === 'dormant' || this.state === 'disabled')
        {
            return;
        }

        if (this.state === 'hit')
        {
            if (time >= this.stateEndsAt)
            {
                this.beginRecovery(time);
            }

            return;
        }

        if (this.state === 'approach')
        {
            this.facePlayer(playerX);

            if (time >= this.stateEndsAt)
            {
                this.beginNextAttack(time, playerX);
            }

            return;
        }

        if (this.state === 'strikeWindup')
        {
            this.strikeZoneValue.telegraph(
                this.x + (this.facing * GUARDIAN_TUNING.strikeOffsetX),
                this.y + 16
            );

            if (time >= this.stateEndsAt)
            {
                this.state = 'strike';
                this.stateEndsAt = time + GUARDIAN_TUNING.strikeActiveMs;
                this.strikeZoneValue.activate(
                    this.x + (this.facing * GUARDIAN_TUNING.strikeOffsetX),
                    this.y + 16,
                    time,
                    GUARDIAN_TUNING.strikeActiveMs
                );
            }

            return;
        }

        if (this.state === 'strike')
        {
            this.strikeZoneValue.moveTo(
                this.x + (this.facing * GUARDIAN_TUNING.strikeOffsetX),
                this.y + 16
            );

            if (time >= this.stateEndsAt)
            {
                this.beginRecovery(time);
            }

            return;
        }

        if (this.state === 'pulseWindup')
        {
            this.pulseZoneValue.telegraph(this.pulseTargetX, GUARDIAN_TUNING.pulseY);

            if (time >= this.stateEndsAt)
            {
                this.state = 'pulse';
                this.stateEndsAt = time + GUARDIAN_TUNING.pulseActiveMs;
                this.pulseZoneValue.activate(
                    this.pulseTargetX,
                    GUARDIAN_TUNING.pulseY,
                    time,
                    GUARDIAN_TUNING.pulseActiveMs
                );
            }

            return;
        }

        if (this.state === 'pulse')
        {
            if (time >= this.stateEndsAt)
            {
                this.beginRecovery(time);
            }

            return;
        }

        if (this.state === 'chargeWindup')
        {
            this.chargeZoneValue.telegraph(
                this.x + (this.facing * GUARDIAN_TUNING.chargeOffsetX),
                this.y + 12
            );

            if (time >= this.stateEndsAt)
            {
                this.state = 'charge';
                this.stateEndsAt = time + GUARDIAN_TUNING.chargeActiveMs;
                this.body.setVelocityX(this.facing * GUARDIAN_TUNING.chargeSpeed);
                this.chargeZoneValue.activate(
                    this.x + (this.facing * GUARDIAN_TUNING.chargeOffsetX),
                    this.y + 12,
                    time,
                    GUARDIAN_TUNING.chargeActiveMs
                );
            }

            return;
        }

        if (this.state === 'charge')
        {
            this.chargeZoneValue.moveTo(
                this.x + (this.facing * GUARDIAN_TUNING.chargeOffsetX),
                this.y + 12
            );

            if (time >= this.stateEndsAt)
            {
                this.beginRecovery(time);
            }

            return;
        }

        if (this.state === 'recover' && time >= this.stateEndsAt)
        {
            this.state = 'approach';
            this.stateEndsAt = time + GUARDIAN_TUNING.approachMs;
        }
    }

    takeDamage (amount: number, time: number): boolean
    {
        if (this.state !== 'recover')
        {
            return false;
        }

        this.healthValue = Math.max(0, this.healthValue - amount);
        this.deactivateAttackZones();

        if (this.healthValue === 0)
        {
            this.state = 'disabled';
            this.body.enable = false;
            this.body.setVelocity(0, 0);
            this.setFillStyle(GUARDIAN_DISABLED_COLOR);
            this.visual.setFillStyle(GUARDIAN_DISABLED_COLOR).setAlpha(0.58);
            return true;
        }

        this.state = 'hit';
        this.stateEndsAt = time + GUARDIAN_TUNING.hitReactionMs;
        this.body.setAccelerationX(0).setVelocityX(-this.facing * 60);
        this.setFillStyle(GUARDIAN_HIT_COLOR);
        return true;
    }

    createAttackDamage (): DamagePayload
    {
        return {
            amount: GUARDIAN_TUNING.damage,
            direction: this.facing,
            knockbackX: GUARDIAN_TUNING.knockbackX,
            knockbackY: GUARDIAN_TUNING.knockbackY
        };
    }

    consumeStrikeHit (): boolean
    {
        return this.state === 'strike' && this.strikeZoneValue.consumeHit();
    }

    consumePulseHit (): boolean
    {
        return this.state === 'pulse' && this.pulseZoneValue.consumeHit();
    }

    consumeChargeHit (): boolean
    {
        return this.state === 'charge' && this.chargeZoneValue.consumeHit();
    }

    get strikeZone (): GuardianAttackZone
    {
        return this.strikeZoneValue;
    }

    get pulseZone (): GuardianAttackZone
    {
        return this.pulseZoneValue;
    }

    get chargeZone (): GuardianAttackZone
    {
        return this.chargeZoneValue;
    }

    get health (): number
    {
        return this.healthValue;
    }

    get isActive (): boolean
    {
        return this.state !== 'dormant' && this.state !== 'disabled';
    }

    get isDefeated (): boolean
    {
        return this.state === 'disabled';
    }

    private beginNextAttack (time: number, playerX: number): void
    {
        const attacks: readonly GuardianAttack[] = ['strike', 'pulse', 'charge'];
        const attack = attacks[this.attackIndex % attacks.length];

        this.attackIndex += 1;
        this.facePlayer(playerX);
        this.body.setVelocityX(0);

        if (attack === 'strike')
        {
            this.state = 'strikeWindup';
            this.stateEndsAt = time + GUARDIAN_TUNING.strikeWindupMs;
            this.setFillStyle(GUARDIAN_WINDUP_COLOR);
            return;
        }

        if (attack === 'pulse')
        {
            this.pulseTargetX = playerX;
            this.state = 'pulseWindup';
            this.stateEndsAt = time + GUARDIAN_TUNING.pulseWindupMs;
            this.setFillStyle(GUARDIAN_WINDUP_COLOR);
            return;
        }

        this.state = 'chargeWindup';
        this.stateEndsAt = time + GUARDIAN_TUNING.chargeWindupMs;
        this.setFillStyle(GUARDIAN_WINDUP_COLOR);
    }

    private beginRecovery (time: number): void
    {
        this.deactivateAttackZones();
        this.body.setVelocityX(0);
        this.state = 'recover';
        this.stateEndsAt = time + GUARDIAN_TUNING.recoveryMs;
        this.setFillStyle(GUARDIAN_ACTIVE_COLOR);
    }

    private deactivateAttackZones (): void
    {
        this.strikeZoneValue.deactivate();
        this.pulseZoneValue.deactivate();
        this.chargeZoneValue.deactivate();
    }

    private facePlayer (playerX: number): void
    {
        this.facing = playerX < this.x ? -1 : 1;
    }

    private updateVisual (): void
    {
        this.visual
            .setPosition(Math.round(this.x), Math.round(this.y));

        if (this.state === 'dormant')
        {
            this.visual.setFillStyle(GUARDIAN_DORMANT_COLOR).setAlpha(0.42);
        }
        else if (this.state === 'disabled')
        {
            this.visual.setFillStyle(GUARDIAN_DISABLED_COLOR).setAlpha(0.58);
        }
        else if (this.state === 'hit')
        {
            this.visual.setFillStyle(GUARDIAN_HIT_COLOR).setAlpha(1);
        }
        else if (
            this.state === 'strikeWindup'
            || this.state === 'pulseWindup'
            || this.state === 'chargeWindup'
        )
        {
            this.visual.setFillStyle(GUARDIAN_WINDUP_COLOR).setAlpha(1);
        }
        else
        {
            this.visual.setFillStyle(GUARDIAN_ACTIVE_COLOR).setAlpha(1);
        }
    }
}
