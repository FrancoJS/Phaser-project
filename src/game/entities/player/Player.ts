import { GameObjects, Scene } from 'phaser';
import { DamagePayload } from '../../combat/Damage';
import { COMBAT_TUNING, PLAYER_TUNING } from '../../config/gameplayTuning';
import { AttackHitbox } from './AttackHitbox';
import { PlayerInput } from './PlayerInput';

const PLAYER_ATTACK_COLOR = 0xe9efff;
const PLAYER_HURT_COLOR = 0xf07878;
const PLAYER_DEAD_COLOR = 0x4d3030;

export type PlayerState = 'idle' | 'run' | 'jump' | 'fall' | 'attack' | 'hurt' | 'dead';

export class Player extends GameObjects.Rectangle
{
    declare body: Phaser.Physics.Arcade.Body;

    private readonly playerInput: PlayerInput;
    private readonly attackHitboxValue: AttackHitbox;
    private readonly visual: GameObjects.Image;
    private lastGroundedAt = Number.NEGATIVE_INFINITY;
    private jumpBufferedUntil = Number.NEGATIVE_INFINITY;
    private attackEndsAt = Number.NEGATIVE_INFINITY;
    private nextAttackAt = Number.NEGATIVE_INFINITY;
    private hurtEndsAt = Number.NEGATIVE_INFINITY;
    private invulnerableUntil = Number.NEGATIVE_INFINITY;
    private healthValue: number = COMBAT_TUNING.playerMaxHealth;

    facing = 1;
    state: PlayerState = 'fall';

    constructor (scene: Scene, x: number, y: number)
    {
        super(
            scene,
            x,
            y,
            PLAYER_TUNING.visualWidth,
            PLAYER_TUNING.visualHeight,
            0xc8d0d9
        );

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.body
            .setSize(PLAYER_TUNING.colliderWidth, PLAYER_TUNING.colliderHeight)
            .setOffset(
                (PLAYER_TUNING.visualWidth - PLAYER_TUNING.colliderWidth) / 2,
                PLAYER_TUNING.visualHeight - PLAYER_TUNING.colliderHeight
            )
            .setMaxVelocity(PLAYER_TUNING.maxSpeed, PLAYER_TUNING.maxFallSpeed)
            .setCollideWorldBounds(true);

        this.setDepth(2).setAlpha(0);
        this.visual = scene.add.image(x, y, 'player-explorer').setDepth(3);
        this.playerInput = new PlayerInput(scene);
        this.attackHitboxValue = new AttackHitbox(scene);
    }

    update (time: number): void
    {
        this.updateVisual(time);
        this.attackHitboxValue.update(time);

        if (this.state === 'dead')
        {
            return;
        }

        if (this.state === 'hurt' && time < this.hurtEndsAt)
        {
            this.updateInvulnerabilityVisual(time);
            return;
        }

        if (this.state === 'hurt')
        {
            this.visual.clearTint().setAlpha(1);
        }

        if (this.state === 'attack')
        {
            if (time < this.attackEndsAt)
            {
                this.body.setAccelerationX(0);
                return;
            }

            this.attackHitboxValue.deactivate();
            this.visual.clearTint();
        }

        const grounded = this.isGrounded();

        if (grounded)
        {
            this.lastGroundedAt = time;
        }

        if (this.playerInput.isJumpJustPressed())
        {
            this.jumpBufferedUntil = time + PLAYER_TUNING.jumpBufferMs;
        }

        this.applyHorizontalMovement(grounded);
        this.tryJump(time);
        this.applyVariableJumpHeight();

        if (this.playerInput.isAttackJustPressed())
        {
            this.tryStartAttack(time);
            return;
        }

        this.updateState(grounded);
    }

    takeDamage (damage: DamagePayload, time: number): boolean
    {
        if (this.state === 'dead' || time < this.invulnerableUntil)
        {
            return false;
        }

        this.healthValue = Math.max(0, this.healthValue - damage.amount);
        this.attackHitboxValue.deactivate();
        this.body
            .setAccelerationX(0)
            .setVelocity(damage.direction * damage.knockbackX, damage.knockbackY);
        this.invulnerableUntil = time + COMBAT_TUNING.invulnerabilityMs;

        if (this.healthValue === 0)
        {
            this.state = 'dead';
            this.visual.setTint(PLAYER_DEAD_COLOR).setAlpha(1);
            return true;
        }

        this.state = 'hurt';
        this.hurtEndsAt = time + COMBAT_TUNING.hurtDurationMs;
        this.visual.setTint(PLAYER_HURT_COLOR);
        return true;
    }

    consumeAttackHit (): boolean
    {
        return this.state === 'attack' && this.attackHitboxValue.consumeHit();
    }

    get attackHitbox (): AttackHitbox
    {
        return this.attackHitboxValue;
    }

    get health (): number
    {
        return this.healthValue;
    }

    get isDead (): boolean
    {
        return this.state === 'dead';
    }

    forceDefeat (): void
    {
        this.healthValue = 0;
        this.attackHitboxValue.deactivate();
        this.body.setAcceleration(0, 0).setVelocity(0, 0);
        this.state = 'dead';
        this.visual.setTint(PLAYER_DEAD_COLOR).setAlpha(1);
    }

    private applyHorizontalMovement (grounded: boolean): void
    {
        const direction = this.playerInput.getMoveAxis();
        const acceleration = grounded
            ? PLAYER_TUNING.groundAcceleration
            : PLAYER_TUNING.airAcceleration;
        const deceleration = grounded
            ? PLAYER_TUNING.groundDeceleration
            : PLAYER_TUNING.airDeceleration;

        this.body.setDragX(deceleration);

        if (direction === 0)
        {
            this.body.setAccelerationX(0);
            return;
        }

        this.facing = direction;
        this.body.setAccelerationX(direction * acceleration);
    }

    private tryJump (time: number): void
    {
        const hasBufferedJump = time <= this.jumpBufferedUntil;
        const canUseCoyoteTime = time - this.lastGroundedAt <= PLAYER_TUNING.coyoteTimeMs;

        if (!hasBufferedJump || !canUseCoyoteTime)
        {
            return;
        }

        this.body.setVelocityY(PLAYER_TUNING.jumpVelocity);
        this.jumpBufferedUntil = Number.NEGATIVE_INFINITY;
        this.lastGroundedAt = Number.NEGATIVE_INFINITY;
    }

    private tryStartAttack (time: number): void
    {
        if (time < this.nextAttackAt)
        {
            return;
        }

        this.state = 'attack';
        this.attackEndsAt = time + COMBAT_TUNING.attackDurationMs;
        this.nextAttackAt = time + COMBAT_TUNING.attackCooldownMs;
        this.body.setAccelerationX(0).setVelocityX(0);
        this.attackHitboxValue.activate(
            this.x + (this.facing * COMBAT_TUNING.attackOffsetX),
            this.y + 4,
            time
        );
        this.visual.setTint(PLAYER_ATTACK_COLOR);
    }

    private applyVariableJumpHeight (): void
    {
        if (!this.playerInput.isJumpJustReleased() || this.body.velocity.y >= 0)
        {
            return;
        }

        this.body.setVelocityY(Math.max(this.body.velocity.y, PLAYER_TUNING.jumpCutVelocity));
    }

    private updateState (grounded: boolean): void
    {
        if (!grounded)
        {
            this.state = this.body.velocity.y < 0 ? 'jump' : 'fall';
            return;
        }

        this.state = Math.abs(this.body.velocity.x) > 1 ? 'run' : 'idle';
    }

    private isGrounded (): boolean
    {
        return this.body.blocked.down || this.body.touching.down;
    }

    private updateInvulnerabilityVisual (time: number): void
    {
        const isBlinking = Math.floor(time / 80) % 2 === 0;

        this.visual.setAlpha(isBlinking ? 0.42 : 1);
    }

    private updateVisual (time: number): void
    {
        this.visual
            .setPosition(Math.round(this.x), Math.round(this.y))
            .setFlipX(this.facing < 0);

        if (this.state === 'hurt')
        {
            this.updateInvulnerabilityVisual(time);
        }
    }
}
