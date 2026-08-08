import { GameObjects, Input, Scene, Sound } from 'phaser';
import { CAMERA_TUNING, COMBAT_TUNING, DEBUG_TUNING } from '../config/gameplayTuning';
import { CombatTarget } from '../entities/CombatTarget';
import { Player } from '../entities/player/Player';
import { GREYBOX_PLATFORMS, GREYBOX_WORLD, GreyboxPlatform } from '../world/greyboxLayout';

export class DemoScene extends Scene
{
    private player!: Player;
    private combatTarget!: CombatTarget;
    private platforms: GameObjects.Rectangle[] = [];
    private healthSegments: GameObjects.Rectangle[] = [];
    private debugEnabled: boolean = DEBUG_TUNING.startsEnabled;
    private debugGraphics!: GameObjects.Graphics;
    private debugText!: GameObjects.Text;
    private debugKey!: Phaser.Input.Keyboard.Key;
    private restartPending = false;

    constructor ()
    {
        super('DemoScene');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor('#08090c');
        this.physics.world.setBounds(0, 0, GREYBOX_WORLD.width, GREYBOX_WORLD.height);

        this.platforms = GREYBOX_PLATFORMS.map((platform) => this.createPlatform(platform));
        this.player = new Player(this, GREYBOX_WORLD.playerSpawn.x, GREYBOX_WORLD.playerSpawn.y);
        this.combatTarget = new CombatTarget(
            this,
            GREYBOX_WORLD.combatTargetSpawn.x,
            GREYBOX_WORLD.combatTargetSpawn.y
        );

        this.physics.add.collider(this.player, this.platforms);
        this.physics.add.overlap(this.player.attackHitbox, this.combatTarget, () => this.handleAttackHit());
        this.physics.add.overlap(this.player, this.combatTarget, () => this.handleContactDamage());

        this.cameras.main
            .setBounds(0, 0, GREYBOX_WORLD.width, GREYBOX_WORLD.height)
            .setDeadzone(CAMERA_TUNING.deadzoneWidth, CAMERA_TUNING.deadzoneHeight)
            .startFollow(this.player, true, CAMERA_TUNING.lerpX, CAMERA_TUNING.lerpY);

        this.debugGraphics = this.add.graphics().setDepth(20);
        this.debugText = this.add.text(8, 8, '', {
            color: '#9ef0c0',
            fontFamily: 'monospace',
            fontSize: '12px'
        }).setDepth(21).setScrollFactor(0).setVisible(false);
        this.healthSegments = Array.from({ length: COMBAT_TUNING.playerMaxHealth }, (_, index) => {
            return this.add.rectangle(16 + (index * 14), 20, 10, 6, 0xc8d0d9)
                .setDepth(21)
                .setScrollFactor(0);
        });
        const keyboard = this.input.keyboard;

        if (keyboard === null)
        {
            throw new Error('Keyboard input is required for greybox debug controls.');
        }

        this.debugKey = keyboard.addKey(Input.Keyboard.KeyCodes.F1);
    }

    update (time: number): void
    {
        this.player.update(time);
        this.cameras.main.setFollowOffset(this.player.facing * CAMERA_TUNING.lookAhead, 0);
        this.updateHealthHud();

        if (this.player.isDead && !this.restartPending)
        {
            this.restartPending = true;
            this.time.delayedCall(COMBAT_TUNING.deathRestartMs, () => this.scene.restart());
        }

        if (Input.Keyboard.JustDown(this.debugKey))
        {
            this.debugEnabled = !this.debugEnabled;
        }

        this.renderDebug();
    }

    private handleAttackHit (): void
    {
        if (!this.player.consumeAttackHit())
        {
            return;
        }

        if (this.combatTarget.takeDamage(COMBAT_TUNING.playerAttackDamage))
        {
            this.playFeedbackTone(COMBAT_TUNING.hitToneFrequency);
            this.cameras.main.shake(
                COMBAT_TUNING.impactShakeDurationMs,
                COMBAT_TUNING.impactShakeIntensity
            );
        }
    }

    private handleContactDamage (): void
    {
        const direction = this.player.x < this.combatTarget.x ? -1 : 1;

        if (this.player.takeDamage(this.combatTarget.createContactDamage(direction), this.time.now))
        {
            this.playFeedbackTone(COMBAT_TUNING.hurtToneFrequency);
            this.cameras.main.shake(
                COMBAT_TUNING.impactShakeDurationMs,
                COMBAT_TUNING.impactShakeIntensity
            );
        }
    }

    private createPlatform (platform: GreyboxPlatform): GameObjects.Rectangle
    {
        const rectangle = this.add.rectangle(
            platform.x,
            platform.y,
            platform.width,
            platform.height,
            0x3d4652
        ).setDepth(1);

        this.physics.add.existing(rectangle, true);

        return rectangle;
    }

    private renderDebug (): void
    {
        this.debugGraphics.clear();

        if (!this.debugEnabled)
        {
            this.debugText.setVisible(false);
            return;
        }

        const body = this.player.body;

        this.debugGraphics
            .lineStyle(1, 0x9ef0c0, 1)
            .strokeRect(body.x, body.y, body.width, body.height);

        if (this.player.attackHitbox.isEnabled)
        {
            const attackBody = this.player.attackHitbox.body;

            this.debugGraphics
                .lineStyle(1, 0x82b8ff, 1)
                .strokeRect(attackBody.x, attackBody.y, attackBody.width, attackBody.height);
        }

        const targetBody = this.combatTarget.body;

        this.debugGraphics
            .lineStyle(1, 0xff8e8e, 1)
            .strokeRect(targetBody.x, targetBody.y, targetBody.width, targetBody.height);
        this.debugText
            .setText([
                'DEBUG (F1)',
                `state: ${this.player.state}`,
                `health: ${this.player.health}/${COMBAT_TUNING.playerMaxHealth}`,
                `target: ${this.combatTarget.health}/${COMBAT_TUNING.targetMaxHealth}`,
                `velocity: ${Math.round(body.velocity.x)}, ${Math.round(body.velocity.y)}`,
                `position: ${Math.round(this.player.x)}, ${Math.round(this.player.y)}`
            ])
            .setVisible(true);
    }

    private updateHealthHud (): void
    {
        this.healthSegments.forEach((segment, index) => {
            const isAvailable = index < this.player.health;

            segment.setFillStyle(isAvailable ? 0xc8d0d9 : 0x3b3030);
        });
    }

    private playFeedbackTone (frequency: number): void
    {
        if (!(this.sound instanceof Sound.WebAudioSoundManager))
        {
            return;
        }

        const context = this.sound.context;

        if (context.state !== 'running')
        {
            return;
        }

        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const startTime = context.currentTime;
        const endTime = startTime + (COMBAT_TUNING.feedbackToneDurationMs / 1000);

        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(frequency, startTime);
        gain.gain.setValueAtTime(0.025, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, endTime);
        oscillator.connect(gain);
        gain.connect(this.sound.destination);
        oscillator.start(startTime);
        oscillator.stop(endTime);
    }
}
