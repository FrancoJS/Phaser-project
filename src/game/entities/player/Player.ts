import { GameObjects, Scene } from 'phaser';
import { DamagePayload } from '../../combat/Damage';
import { COMBAT_TUNING, PLAYER_TUNING } from '../../config/gameplayTuning';
import { AttackHitbox } from './AttackHitbox';
import { PlayerInput } from './PlayerInput';

const PLAYER_ATTACK_COLOR = 0xe9efff;
const PLAYER_HURT_COLOR = 0xf07878;
const PLAYER_DEAD_COLOR = 0x4d3030;
const PLAYER_TEXTURE = 'player-protagonist-v2';

const PLAYER_ANIMATIONS = {
    sit: { frames: [0], frameRate: 1, repeat: -1 },
    standUp: { frames: [1, 2, 3, 4, 5], frameRate: 7, repeat: 0 },
    idle: { frames: [8, 9, 10, 11], frameRate: 4, repeat: -1 },
    walk: { frames: [16, 17, 18, 19, 20, 21, 22, 23], frameRate: 10, repeat: -1 },
    run: { frames: [24, 25, 26, 27, 28, 29, 30, 31], frameRate: 14, repeat: -1 },
    jump: { frames: [32, 33, 34], frameRate: 8, repeat: 0 },
    fall: { frames: [35, 36], frameRate: 6, repeat: -1 },
    land: { frames: [37, 38, 39], frameRate: 12, repeat: 0 },
    interact: { frames: [40, 41, 42, 43], frameRate: 6, repeat: -1 }
} as const;

type PlayerAnimation = keyof typeof PLAYER_ANIMATIONS;

export type PlayerState =
    | 'seated'
    | 'gettingUp'
    | 'edgeRefusal'
    | 'airlock'
    | 'dialogue'
    | 'idle'
    | 'run'
    | 'jump'
    | 'fall'
    | 'landing'
    | 'attack'
    | 'hurt'
    | 'dead';

export type PlayerControlMode = 'locked' | 'exploration' | 'dialogue' | 'airlock';
export type PressureGearState = 'sealed' | 'open';

export class Player extends GameObjects.Rectangle
{
    declare body: Phaser.Physics.Arcade.Body;

    private readonly playerInput: PlayerInput;
    private readonly attackHitboxValue: AttackHitbox;
    private readonly visual: GameObjects.Sprite;
    private lastGroundedAt = Number.NEGATIVE_INFINITY;
    private jumpBufferedUntil = Number.NEGATIVE_INFINITY;
    private attackEndsAt = Number.NEGATIVE_INFINITY;
    private nextAttackAt = Number.NEGATIVE_INFINITY;
    private hurtEndsAt = Number.NEGATIVE_INFINITY;
    private invulnerableUntil = Number.NEGATIVE_INFINITY;
    private landingEndsAt = Number.NEGATIVE_INFINITY;
    private healthValue: number = COMBAT_TUNING.playerMaxHealth;
    private controlModeValue: PlayerControlMode = 'exploration';
    private combatEnabledValue = true;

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
        this.createAnimations(scene);
        this.visual = scene.add.sprite(x, y, PLAYER_TEXTURE, 8)
            .setOrigin(0.5, 1)
            .setDepth(3);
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

        if (this.controlModeValue !== 'exploration')
        {
            this.body.setAccelerationX(0).setVelocityX(0);
            this.updateContextualVisual();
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

        if (this.combatEnabledValue && this.playerInput.isAttackJustPressed())
        {
            this.tryStartAttack(time);
            return;
        }

        this.updateState(grounded, time);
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

    get controlMode (): PlayerControlMode
    {
        return this.controlModeValue;
    }

    get hasMovementInput (): boolean
    {
        return this.playerInput.hasMovementInput;
    }

    get isInteractJustPressed (): boolean
    {
        return this.playerInput.isInteractJustPressed();
    }

    setControlMode (mode: PlayerControlMode, state?: PlayerState): void
    {
        this.controlModeValue = mode;
        this.attackHitboxValue.deactivate();
        this.body.setAccelerationX(0).setVelocityX(0);

        if (state !== undefined)
        {
            this.state = state;
        }

    }

    setCombatEnabled (enabled: boolean): void
    {
        this.combatEnabledValue = enabled;
        if (!enabled)
        {
            this.attackHitboxValue.deactivate();
        }
    }

    setPressureGear (state: PressureGearState): void
    {
        void state;
        if (this.controlModeValue === 'exploration')
        {
            this.updateContextualVisual();
        }
    }

    resumeExploration (): void
    {
        this.body.setAllowGravity(true).setVelocityY(0);
        this.controlModeValue = 'exploration';
        this.state = 'idle';
        this.updateContextualVisual();
    }

    beginAirlockTransit (): void
    {
        this.body.setAcceleration(0, 0).setVelocity(0, 0).setAllowGravity(false);
        this.visual.setVisible(false);
    }

    completeAirlockTransit (x: number, y: number): void
    {
        this.setPosition(x, y);
        this.body.updateFromGameObject();
        this.body.setVelocity(0, 0).setAllowGravity(true);
        this.visual.setVisible(true).setTexture(PLAYER_TEXTURE).clearTint();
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
        this.visual.setTint(PLAYER_ATTACK_COLOR);
        this.attackHitboxValue.activate(
            this.x + (this.facing * COMBAT_TUNING.attackOffsetX),
            this.y + 4,
            time
        );
    }

    private applyVariableJumpHeight (): void
    {
        if (!this.playerInput.isJumpJustReleased() || this.body.velocity.y >= 0)
        {
            return;
        }

        this.body.setVelocityY(Math.max(this.body.velocity.y, PLAYER_TUNING.jumpCutVelocity));
    }

    private updateState (grounded: boolean, time: number): void
    {
        if (!grounded)
        {
            this.state = this.body.velocity.y < 0 ? 'jump' : 'fall';
            return;
        }

        if ((this.state === 'jump' || this.state === 'fall') && time >= this.landingEndsAt)
        {
            this.state = 'landing';
            this.landingEndsAt = time + 180;
            return;
        }

        if (this.state === 'landing' && time < this.landingEndsAt)
        {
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
            .setPosition(Math.round(this.x), Math.round(this.body.bottom))
            .setFlipX(this.facing < 0);

        if (this.controlModeValue === 'exploration' && this.state !== 'attack' && this.state !== 'hurt')
        {
            this.updateContextualVisual();
        }

        if (this.state === 'hurt')
        {
            this.updateInvulnerabilityVisual(time);
        }
    }

    private updateContextualVisual (): void
    {
        if (this.controlModeValue === 'dialogue')
        {
            this.playAnimation('interact');
            return;
        }

        if (this.state === 'seated')
        {
            this.playAnimation('sit');
            return;
        }

        if (this.state === 'gettingUp')
        {
            this.playAnimation('standUp');
            return;
        }

        if (this.state === 'jump')
        {
            this.playAnimation('jump');
            return;
        }

        if (this.state === 'fall')
        {
            this.playAnimation('fall');
            return;
        }

        if (this.state === 'landing')
        {
            this.playAnimation('land');
            return;
        }

        if (this.state === 'run')
        {
            const animation: PlayerAnimation = Math.abs(this.body.velocity.x) >= 112 ? 'run' : 'walk';

            this.playAnimation(animation);
            return;
        }

        this.playAnimation('idle');
    }

    private createAnimations (scene: Scene): void
    {
        Object.entries(PLAYER_ANIMATIONS).forEach(([name, definition]) => {
            const key = `player-${name}`;

            if (!scene.anims.exists(key))
            {
                scene.anims.create({
                    key,
                    frames: definition.frames.map((frame) => ({ key: PLAYER_TEXTURE, frame })),
                    frameRate: definition.frameRate,
                    repeat: definition.repeat
                });
            }
        });
    }

    private playAnimation (animation: PlayerAnimation): void
    {
        const key = `player-${animation}`;

        if (this.visual.anims.currentAnim?.key !== key)
        {
            this.visual.play(key);
        }
    }
}
