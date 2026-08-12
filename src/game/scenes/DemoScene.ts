import { GameObjects, Input, Scene, Sound } from 'phaser';
import { CAMERA_TUNING, COMBAT_TUNING, DEBUG_TUNING, FUSED_WORKER_TUNING, GUARDIAN_TUNING, PROLOGUE_TUNING } from '../config/gameplayTuning';
import { VigilanceGuardian } from '../entities/bosses/VigilanceGuardian';
import { FusedWorker } from '../entities/enemies/FusedWorker';
import { Player } from '../entities/player/Player';
import { CreatureGuide } from '../world/CreatureGuide';
import { DangerSignal } from '../world/DangerSignal';
import { CheckpointSnapshot, DemoBeat, DemoProgression } from '../world/DemoProgression';
import { GREYBOX_PLATFORMS, GREYBOX_WORLD, GreyboxPlatform } from '../world/greyboxLayout';

interface DemoSceneData
{
    checkpoint?: CheckpointSnapshot;
    escapedPrologue?: boolean;
}

const BEAT_LABELS: Record<DemoBeat, string> = {
    prologue: 'prologo: puerta sellada',
    entry: 'acceso de emergencia',
    danger: 'senal de peligro',
    firstEnemy: 'primer enemigo',
    exploration: 'exploracion',
    pursuit: 'vigilancia en alerta',
    checkpoint: 'antesala del guardian',
    arena: 'camara de vigilancia',
    revelation: 'revelacion geometrica'
};

export class DemoScene extends Scene
{
    private player!: Player;
    private fusedWorker!: FusedWorker;
    private guardian!: VigilanceGuardian;
    private dangerSignal!: DangerSignal;
    private creatureGuide: CreatureGuide | undefined;
    private progression!: DemoProgression;
    private platforms: GameObjects.Rectangle[] = [];
    private pressureFixtures: GameObjects.Rectangle[] = [];
    private healthSegments: GameObjects.Rectangle[] = [];
    private debugEnabled: boolean = DEBUG_TUNING.startsEnabled;
    private debugGraphics!: GameObjects.Graphics;
    private debugText!: GameObjects.Text;
    private routeText!: GameObjects.Text;
    private rescueFlash!: GameObjects.Rectangle;
    private bossHealthBack!: GameObjects.Rectangle;
    private bossHealthFill!: GameObjects.Rectangle;
    private debugKey!: Phaser.Input.Keyboard.Key;
    private prologueGate: GameObjects.Rectangle | undefined;
    private prologueGateVisual: GameObjects.Image | undefined;
    private arenaGate!: GameObjects.Rectangle;
    private arenaExitGate!: GameObjects.Rectangle;
    private arenaGateVisual!: GameObjects.Image;
    private arenaExitGateVisual!: GameObjects.Image;
    private activeCheckpoint: CheckpointSnapshot | undefined;
    private escapedPrologue = false;
    private prologueGateOpened = false;
    private rescuePending = false;
    private pressureActive = false;
    private guardianEncounterStarted = false;
    private guardianEncounterFinished = false;
    private routeStartedAt = 0;
    private restartPending = false;

    constructor ()
    {
        super('DemoScene');
    }

    init (data: DemoSceneData): void
    {
        this.activeCheckpoint = data.checkpoint;
        this.escapedPrologue = data.escapedPrologue === true || data.checkpoint !== undefined;
    }

    create ()
    {
        this.cameras.main.setBackgroundColor('#08090c');
        this.physics.world.setBounds(0, 0, GREYBOX_WORLD.width, GREYBOX_WORLD.height);
        this.createBackgrounds();
        this.platforms = GREYBOX_PLATFORMS.map((platform) => this.createPlatform(platform));
        this.createRouteLandmarks();

        if (!this.escapedPrologue)
        {
            this.createPrologueGate();
            this.creatureGuide = new CreatureGuide(
                this,
                GREYBOX_WORLD.creatureSpawn.x,
                GREYBOX_WORLD.creatureSpawn.y
            );
        }

        const spawn = this.activeCheckpoint ?? (this.escapedPrologue
            ? {
                spawnX: GREYBOX_WORLD.postPrologueSpawn.x,
                spawnY: GREYBOX_WORLD.postPrologueSpawn.y
            }
            : {
                spawnX: GREYBOX_WORLD.playerSpawn.x,
                spawnY: GREYBOX_WORLD.playerSpawn.y
            });

        this.player = new Player(this, spawn.spawnX, spawn.spawnY);
        this.dangerSignal = new DangerSignal(
            this,
            GREYBOX_WORLD.dangerSignal.x,
            GREYBOX_WORLD.dangerSignal.y
        );
        this.fusedWorker = new FusedWorker(
            this,
            GREYBOX_WORLD.firstEnemySpawn.x,
            GREYBOX_WORLD.firstEnemySpawn.y
        );
        this.guardian = new VigilanceGuardian(
            this,
            GREYBOX_WORLD.arena.x,
            GUARDIAN_TUNING.arenaFloorY
        );
        this.createArenaGates();

        this.physics.add.collider(this.player, this.platforms);

        if (this.prologueGate !== undefined)
        {
            this.physics.add.collider(this.player, this.prologueGate);
        }

        this.physics.add.collider(this.fusedWorker, this.platforms);
        this.physics.add.collider(this.guardian, this.platforms);
        this.physics.add.collider(this.player, this.arenaGate);
        this.physics.add.collider(this.player, this.arenaExitGate);
        this.physics.add.overlap(this.player.attackHitbox, this.fusedWorker, () => this.handleAttackHit());
        this.physics.add.overlap(this.player.attackHitbox, this.guardian, () => this.handleGuardianHit());
        this.physics.add.overlap(this.fusedWorker.strikeHitbox, this.player, () => this.handleEnemyAttackHit());
        this.physics.add.overlap(this.guardian.strikeZone, this.player, () => this.handleGuardianStrikeHit());
        this.physics.add.overlap(this.guardian.pulseZone, this.player, () => this.handleGuardianPulseHit());
        this.physics.add.overlap(this.guardian.chargeZone, this.player, () => this.handleGuardianChargeHit());

        this.cameras.main
            .setBounds(0, 0, GREYBOX_WORLD.width, GREYBOX_WORLD.height)
            .setDeadzone(CAMERA_TUNING.deadzoneWidth, CAMERA_TUNING.deadzoneHeight)
            .startFollow(this.player, true, CAMERA_TUNING.lerpX, CAMERA_TUNING.lerpY);

        this.createHud();
        this.progression = new DemoProgression((beat) => this.handleBeatChanged(beat));
        this.routeStartedAt = this.time.now;

        if (this.activeCheckpoint !== undefined)
        {
            this.progression.restoreFromCheckpoint();
        }
        else if (this.escapedPrologue)
        {
            this.progression.reach('entry');
        }
        else
        {
            this.updateRouteHud(this.progression.currentBeat, this.time.now);
        }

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
        this.dangerSignal.update(time, this.player.x);
        this.fusedWorker.update(time, this.player.x, this.player.y);
        this.guardian.update(time, this.player.x);
        this.updatePrologue(time);

        if (this.escapedPrologue)
        {
            this.updateRouteFlow();
        }

        this.updatePressureFixtures(time);
        this.cameras.main.setFollowOffset(this.player.facing * CAMERA_TUNING.lookAhead, 0);
        this.updateHealthHud();
        this.updateBossHud();
        this.updateRouteHud(this.progression.currentBeat, time);

        if (this.player.isDead && !this.restartPending && !this.rescuePending)
        {
            this.restartPending = true;
            this.time.delayedCall(COMBAT_TUNING.deathRestartMs, () => {
                this.scene.restart({ checkpoint: this.activeCheckpoint, escapedPrologue: this.escapedPrologue });
            });
        }

        if (Input.Keyboard.JustDown(this.debugKey))
        {
            this.debugEnabled = !this.debugEnabled;
        }

        this.renderDebug();
    }

    private createRouteLandmarks (): void
    {
        const guardian = GREYBOX_WORLD.guardianEncounter;

        this.add.image(
            guardian.x,
            guardian.y,
            'boss-vigilance-guardian'
        ).setDepth(0).setAlpha(0.24).setTint(0x6c5155);

        for (const x of [4000, 4300, 4600, 4900, 5200])
        {
            const fixture = this.add.rectangle(x, 436, 28, 220, 0xb8534e, 0.12).setDepth(0);

            this.pressureFixtures.push(fixture);
        }

        const checkpoint = GREYBOX_WORLD.checkpoint;

        this.add.image(checkpoint.x, checkpoint.y, 'environment-checkpoint').setDepth(1);
    }

    private createBackgrounds (): void
    {
        for (let x = 320; x <= 5440; x += 640)
        {
            this.add.image(x, 520, 'background-access').setDepth(-3);
        }

        this.add.image(GREYBOX_WORLD.arena.x, 520, 'background-arena').setDepth(-3);
        this.add.image(GREYBOX_WORLD.revelation.x, 520, 'background-reveal').setDepth(-3);
    }

    private createPrologueGate (): void
    {
        const gate = GREYBOX_WORLD.prologueGate;

        this.prologueGate = this.add.rectangle(
            gate.x,
            gate.y,
            gate.width,
            gate.height,
            0x000000,
            0
        ).setDepth(2);
        this.prologueGateVisual = this.add.image(
            gate.x,
            gate.y,
            'environment-security-gate'
        ).setDepth(2);
        this.physics.add.existing(this.prologueGate, true);
    }

    private createArenaGates (): void
    {
        this.arenaGate = this.createArenaGate(GREYBOX_WORLD.arenaGate.x);
        this.arenaExitGate = this.createArenaGate(GREYBOX_WORLD.arenaExitGate.x);
        this.arenaGateVisual = this.createArenaGateVisual(GREYBOX_WORLD.arenaGate.x);
        this.arenaExitGateVisual = this.createArenaGateVisual(GREYBOX_WORLD.arenaExitGate.x);
    }

    private createArenaGateVisual (x: number): GameObjects.Image
    {
        return this.add.image(
            x,
            GREYBOX_WORLD.arenaGate.y,
            'environment-security-gate'
        ).setDepth(2).setVisible(false);
    }

    private createArenaGate (x: number): GameObjects.Rectangle
    {
        const gate = this.add.rectangle(
            x,
            GREYBOX_WORLD.arenaGate.y,
            GUARDIAN_TUNING.arenaGateWidth,
            GUARDIAN_TUNING.arenaGateHeight,
            0x000000,
            0
        ).setDepth(2).setVisible(false);

        this.physics.add.existing(gate, true);
        const gateBody = gate.body as Phaser.Physics.Arcade.StaticBody;

        gateBody.enable = false;
        return gate;
    }

    private createHud (): void
    {
        this.debugGraphics = this.add.graphics().setDepth(20);
        this.debugText = this.add.text(8, 8, '', {
            color: '#9ef0c0',
            fontFamily: 'monospace',
            fontSize: '12px'
        }).setDepth(21).setScrollFactor(0).setVisible(false);
        this.routeText = this.add.text(632, 8, '', {
            align: 'right',
            color: '#9ba9b8',
            fontFamily: 'monospace',
            fontSize: '10px'
        }).setDepth(21).setOrigin(1, 0).setScrollFactor(0);
        this.rescueFlash = this.add.rectangle(320, 180, 640, 360, 0xb9d8d1, 0)
            .setDepth(30)
            .setScrollFactor(0);
        this.bossHealthBack = this.add.rectangle(
            320,
            16,
            GUARDIAN_TUNING.bossHudWidth,
            GUARDIAN_TUNING.bossHudHeight,
            0x25252d
        ).setDepth(21).setScrollFactor(0).setVisible(false);
        this.bossHealthFill = this.add.rectangle(
            320 - (GUARDIAN_TUNING.bossHudWidth / 2),
            16,
            GUARDIAN_TUNING.bossHudWidth,
            GUARDIAN_TUNING.bossHudHeight,
            0xc4665a
        ).setDepth(22).setOrigin(0, 0.5).setScrollFactor(0).setVisible(false);
        this.healthSegments = Array.from({ length: COMBAT_TUNING.playerMaxHealth }, (_, index) => {
            return this.add.rectangle(16 + (index * 14), 20, 10, 6, 0xc8d0d9)
                .setDepth(21)
                .setScrollFactor(0);
        });
    }

    private updatePrologue (time: number): void
    {
        if (this.escapedPrologue || this.creatureGuide === undefined)
        {
            return;
        }

        this.creatureGuide.update(time);

        if (!this.prologueGateOpened && this.player.x >= GREYBOX_WORLD.creatureSpawn.x - 36)
        {
            this.openPrologueGate();
        }

        if (!this.rescuePending && this.player.x >= GREYBOX_WORLD.guardianEncounter.x - 58)
        {
            this.triggerPrologueDefeat();
        }
    }

    private openPrologueGate (): void
    {
        if (this.prologueGate === undefined)
        {
            return;
        }

        this.prologueGateOpened = true;
        this.creatureGuide?.moveTo(GREYBOX_WORLD.prologueGate.x + 74, GREYBOX_WORLD.creatureSpawn.y);
        const gateBody = this.prologueGate.body as Phaser.Physics.Arcade.StaticBody;

        gateBody.enable = false;
        this.prologueGate.setVisible(false);
        this.prologueGateVisual?.setVisible(false);
    }

    private triggerPrologueDefeat (): void
    {
        this.rescuePending = true;
        this.player.forceDefeat();
        this.creatureGuide?.moveTo(this.player.x + 10, this.player.y - 10);
        this.rescueFlash.setAlpha(0.5);
        this.cameras.main.shake(150, 0.004);
        this.time.delayedCall(PROLOGUE_TUNING.rescueDelayMs, () => {
            this.scene.restart({ escapedPrologue: true });
        });
    }

    private updateRouteFlow (): void
    {
        const playerX = this.player.x;

        if (playerX >= GREYBOX_WORLD.dangerSignal.x - 20)
        {
            this.progression.reach('danger');
        }

        if (playerX >= GREYBOX_WORLD.firstEnemySpawn.x - 80)
        {
            this.progression.reach('firstEnemy');
        }

        if (playerX >= 2400)
        {
            this.progression.reach('exploration');
        }

        if (playerX >= 3900)
        {
            this.progression.reach('pursuit');
        }

        if (playerX >= GREYBOX_WORLD.checkpoint.x - 32)
        {
            this.activateCheckpoint();
            this.progression.reach('checkpoint');
        }

        if (playerX >= GREYBOX_WORLD.arena.x - 260)
        {
            this.progression.reach('arena');
        }

        if (this.guardianEncounterFinished && playerX >= GREYBOX_WORLD.revelation.x - 180)
        {
            this.progression.reach('revelation');
        }
    }

    private handleBeatChanged (beat: DemoBeat): void
    {
        if (beat === 'pursuit')
        {
            this.pressureActive = true;
        }

        if (beat === 'arena')
        {
            this.startGuardianEncounter();
        }

        if (beat === 'revelation')
        {
            this.cameras.main.shake(180, 0.002);
        }
    }

    private activateCheckpoint (): void
    {
        if (this.activeCheckpoint !== undefined)
        {
            return;
        }

        this.activeCheckpoint = {
            spawnX: GREYBOX_WORLD.checkpoint.x + 48,
            spawnY: GREYBOX_WORLD.checkpoint.y
        };
    }

    private updatePressureFixtures (time: number): void
    {
        if (!this.pressureActive)
        {
            return;
        }

        const pulse = (Math.sin(time / 140) + 1) / 2;

        this.pressureFixtures.forEach((fixture, index) => {
            fixture.setAlpha(0.22 + (pulse * 0.36)).setScale(1, 0.8 + (((index % 2) + pulse) * 0.1));
        });
    }

    private startGuardianEncounter (): void
    {
        if (this.guardianEncounterStarted)
        {
            return;
        }

        this.guardianEncounterStarted = true;
        this.setArenaGatesActive(true);
        this.guardian.activate(this.time.now);
        this.cameras.main.shake(160, 0.002);
    }

    private completeGuardianEncounter (): void
    {
        this.guardianEncounterFinished = true;
        this.setArenaGatesActive(false);
        this.cameras.main.shake(220, 0.003);
    }

    private setArenaGatesActive (active: boolean): void
    {
        [this.arenaGate, this.arenaExitGate].forEach((gate) => {
            const gateBody = gate.body as Phaser.Physics.Arcade.StaticBody;

            gateBody.enable = active;
            gate.setVisible(active);
        });
        this.arenaGateVisual.setVisible(active);
        this.arenaExitGateVisual.setVisible(active);
    }

    private handleAttackHit (): void
    {
        if (!this.player.consumeAttackHit())
        {
            return;
        }

        if (this.fusedWorker.takeDamage(COMBAT_TUNING.playerAttackDamage, this.time.now))
        {
            this.playFeedbackTone(COMBAT_TUNING.hitToneFrequency);
            this.cameras.main.shake(
                COMBAT_TUNING.impactShakeDurationMs,
                COMBAT_TUNING.impactShakeIntensity
            );
        }
    }

    private handleEnemyAttackHit (): void
    {
        if (!this.fusedWorker.consumeAttackHit())
        {
            return;
        }

        if (this.player.takeDamage(this.fusedWorker.createAttackDamage(), this.time.now))
        {
            this.playFeedbackTone(COMBAT_TUNING.hurtToneFrequency);
            this.cameras.main.shake(
                COMBAT_TUNING.impactShakeDurationMs,
                COMBAT_TUNING.impactShakeIntensity
            );
        }
    }

    private handleGuardianHit (): void
    {
        if (!this.player.consumeAttackHit())
        {
            return;
        }

        if (this.guardian.takeDamage(COMBAT_TUNING.playerAttackDamage, this.time.now))
        {
            this.playFeedbackTone(COMBAT_TUNING.hitToneFrequency);
            this.cameras.main.shake(
                COMBAT_TUNING.impactShakeDurationMs,
                COMBAT_TUNING.impactShakeIntensity
            );

            if (this.guardian.isDefeated)
            {
                this.completeGuardianEncounter();
            }
        }
    }

    private handleGuardianStrikeHit (): void
    {
        if (this.guardian.consumeStrikeHit())
        {
            this.applyGuardianDamage();
        }
    }

    private handleGuardianPulseHit (): void
    {
        if (this.guardian.consumePulseHit())
        {
            this.applyGuardianDamage();
        }
    }

    private handleGuardianChargeHit (): void
    {
        if (this.guardian.consumeChargeHit())
        {
            this.applyGuardianDamage();
        }
    }

    private applyGuardianDamage (): void
    {
        if (this.player.takeDamage(this.guardian.createAttackDamage(), this.time.now))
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
        const topY = platform.y - (platform.height / 2) + 12;

        this.add.rectangle(
            platform.x,
            platform.y,
            platform.width,
            platform.height,
            0x0b1016
        ).setDepth(0);
        this.add.tileSprite(
            platform.x,
            topY,
            platform.width,
            24,
            'environment-catwalk'
        ).setDepth(1);

        const rectangle = this.add.rectangle(
            platform.x,
            platform.y,
            platform.width,
            platform.height,
            0x000000,
            0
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

        const workerBody = this.fusedWorker.body;

        this.debugGraphics
            .lineStyle(1, 0xff8e8e, 1)
            .strokeRect(workerBody.x, workerBody.y, workerBody.width, workerBody.height);

        if (this.fusedWorker.strikeHitbox.isEnabled)
        {
            const workerStrikeBody = this.fusedWorker.strikeHitbox.body;

            this.debugGraphics
                .lineStyle(1, 0xf58b6a, 1)
                .strokeRect(
                    workerStrikeBody.x,
                    workerStrikeBody.y,
                    workerStrikeBody.width,
                    workerStrikeBody.height
                );
        }

        const guardianBody = this.guardian.body;

        this.debugGraphics
            .lineStyle(1, 0xc4665a, 1)
            .strokeRect(guardianBody.x, guardianBody.y, guardianBody.width, guardianBody.height);

        this.renderGuardianAttackZone(this.guardian.strikeZone, 0xf58b6a);
        this.renderGuardianAttackZone(this.guardian.pulseZone, 0xdd635c);
        this.renderGuardianAttackZone(this.guardian.chargeZone, 0xf0a05f);

        this.debugText
            .setText([
                'DEBUG (F4-R)',
                `beat: ${this.progression.currentBeat}`,
                `state: ${this.player.state}`,
                `health: ${this.player.health}/${COMBAT_TUNING.playerMaxHealth}`,
                `worker: ${this.fusedWorker.state} ${this.fusedWorker.health}/${FUSED_WORKER_TUNING.maxHealth}`,
                `guardian: ${this.guardian.state} ${this.guardian.health}/${GUARDIAN_TUNING.maxHealth}`,
                `signal: ${this.dangerSignal.isActivated ? 'active' : 'dormant'}`,
                `checkpoint: ${this.activeCheckpoint === undefined ? 'none' : 'arena'}`,
                `prologue: ${this.escapedPrologue ? 'complete' : 'active'}`,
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

    private updateBossHud (): void
    {
        const shouldShow = this.guardianEncounterStarted;
        const healthRatio = this.guardian.health / GUARDIAN_TUNING.maxHealth;

        this.bossHealthBack.setVisible(shouldShow);
        this.bossHealthFill
            .setVisible(shouldShow)
            .setDisplaySize(GUARDIAN_TUNING.bossHudWidth * healthRatio, GUARDIAN_TUNING.bossHudHeight);
    }

    private renderGuardianAttackZone (zone: GameObjects.Rectangle, color: number): void
    {
        if (!zone.visible)
        {
            return;
        }

        const zoneBody = zone.body as Phaser.Physics.Arcade.Body;

        this.debugGraphics
            .lineStyle(1, color, 1)
            .strokeRect(zoneBody.x, zoneBody.y, zoneBody.width, zoneBody.height);
    }

    private updateRouteHud (beat: DemoBeat, time: number): void
    {
        const elapsedSeconds = Math.floor((time - this.routeStartedAt) / 1000);
        const minutes = Math.floor(elapsedSeconds / 60).toString().padStart(2, '0');
        const seconds = (elapsedSeconds % 60).toString().padStart(2, '0');

        this.routeText.setText([
            `DEMO: ${BEAT_LABELS[beat]}`,
            `TIEMPO: ${minutes}:${seconds}`
        ]);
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
