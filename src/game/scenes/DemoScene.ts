import { GameObjects, Input, Scene, Sound } from 'phaser';
import { CAMERA_TUNING, COMBAT_TUNING, DEBUG_TUNING, FUSED_WORKER_TUNING, GUARDIAN_TUNING, PROLOGUE_TUNING } from '../config/gameplayTuning';
import { VigilanceGuardian } from '../entities/bosses/VigilanceGuardian';
import { FusedWorker } from '../entities/enemies/FusedWorker';
import { Player } from '../entities/player/Player';
import { DialogueController, DialogueSequence } from '../ui/DialogueController';
import { Airlock } from '../world/Airlock';
import { CommunityNpc } from '../world/CommunityNpc';
import { CreatureGuide } from '../world/CreatureGuide';
import { DangerSignal } from '../world/DangerSignal';
import { CheckpointSnapshot, DemoBeat, DemoProgression } from '../world/DemoProgression';
import { GREYBOX_PLATFORMS, GREYBOX_WORLD, GreyboxPlatform } from '../world/greyboxLayout';
import { OpeningAudioController } from '../world/OpeningAudioController';
import { OpeningSequenceController } from '../world/OpeningSequenceController';
import {
    getOpeningZone,
    OPENING_AMBIENT_NPCS,
    OPENING_NPCS,
    OPENING_PLATFORMS,
    OPENING_WORLD,
    OpeningPlatform
} from '../world/openingLayout';

interface DemoSceneData
{
    checkpoint?: CheckpointSnapshot;
    escapedPrologue?: boolean;
    openingComplete?: boolean;
}

const BEAT_LABELS: Record<DemoBeat, string> = {
    opening: 'precipicio occidental',
    community: 'comunidad',
    bridge: 'puente oriental',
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
    private openingComplete = false;
    private openingSequence: OpeningSequenceController | undefined;
    private openingPlatforms: GameObjects.Rectangle[] = [];
    private openingNpcs: CommunityNpc[] = [];
    private westAirlock: Airlock | undefined;
    private eastAirlock: Airlock | undefined;
    private dialogue!: DialogueController;
    private openingAudio: OpeningAudioController | undefined;
    private interactionPrompt!: GameObjects.Text;
    private eastExitUnlocked = false;
    private evidenceTriggered = false;
    private edgeRefusalPending = false;

    constructor ()
    {
        super('DemoScene');
    }

    init (data: DemoSceneData): void
    {
        this.activeCheckpoint = data.checkpoint;
        this.escapedPrologue = data.escapedPrologue === true || data.checkpoint !== undefined;
        this.openingComplete = data.openingComplete === true || this.escapedPrologue;
    }

    create ()
    {
        this.cameras.main.setBackgroundColor('#08090c');
        this.physics.world.setBounds(0, 0, GREYBOX_WORLD.width, GREYBOX_WORLD.height);
        this.createOpeningAnimations();
        this.createBackgrounds();
        this.platforms = GREYBOX_PLATFORMS.map((platform) => this.createPlatform(platform));
        if (!this.openingComplete)
        {
            this.createOpening();
        }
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

        const spawn = !this.openingComplete
            ? { spawnX: OPENING_WORLD.playerSpawn.x, spawnY: OPENING_WORLD.playerSpawn.y }
            : this.activeCheckpoint ?? (this.escapedPrologue
            ? {
                spawnX: GREYBOX_WORLD.postPrologueSpawn.x,
                spawnY: GREYBOX_WORLD.postPrologueSpawn.y
            }
            : {
                spawnX: GREYBOX_WORLD.playerSpawn.x,
                spawnY: GREYBOX_WORLD.playerSpawn.y
            });

        this.player = new Player(this, spawn.spawnX, spawn.spawnY);
        if (!this.openingComplete)
        {
            this.player.setCombatEnabled(false);
            this.player.setControlMode('locked', 'seated');
        }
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
        this.physics.add.collider(this.player, this.openingPlatforms);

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
        this.dialogue = new DialogueController(this);
        this.openingAudio = new OpeningAudioController(this);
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
        else if (this.openingComplete)
        {
            this.progression.reach('prologue');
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
        this.dialogue.update();
        this.player.update(time);
        this.dangerSignal.update(time, this.player.x);
        this.fusedWorker.update(time, this.player.x, this.player.y);
        this.guardian.update(time, this.player.x);
        if (!this.openingComplete)
        {
            this.updateOpening(time);
        }
        else
        {
            this.updatePrologue(time);
        }

        if (this.escapedPrologue)
        {
            this.updateRouteFlow();
        }

        this.updatePressureFixtures(time);
        if (!this.openingComplete && getOpeningZone(this.player.x) === 'bridge')
        {
            this.cameras.main.setFollowOffset(80, -24);
        }
        else
        {
            this.cameras.main.setFollowOffset(this.player.facing * CAMERA_TUNING.lookAhead, 0);
        }
        this.updateHealthHud();
        this.updateBossHud();
        this.updateRouteHud(this.progression.currentBeat, time);

        if (this.player.isDead && !this.restartPending && !this.rescuePending)
        {
            this.restartPending = true;
            this.time.delayedCall(COMBAT_TUNING.deathRestartMs, () => {
                this.scene.restart({
                    checkpoint: this.activeCheckpoint,
                    escapedPrologue: this.escapedPrologue,
                    openingComplete: true
                });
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
            const fixture = this.add.rectangle(
                OPENING_WORLD.routeOffsetX + x,
                436,
                28,
                220,
                0xb8534e,
                0.12
            ).setDepth(0);

            this.pressureFixtures.push(fixture);
        }

        const checkpoint = GREYBOX_WORLD.checkpoint;

        this.add.image(checkpoint.x, checkpoint.y, 'environment-checkpoint').setDepth(1);
    }

    private createBackgrounds (): void
    {
        if (!this.openingComplete)
        {
            this.createStablePrecipiceBackdrop();
            for (let x = 1600; x <= 5440; x += 640)
            {
                this.add.image(x, 520, 'opening-background-community')
                    .setDepth(-5)
                    .setFlipX(Math.floor(x / 640) % 2 === 0);
            }
            for (let x = 6080; x <= 8640; x += 640)
            {
                this.add.image(x, 520, 'opening-background-bridge')
                    .setDepth(-5)
                    .setFlipX(Math.floor(x / 640) % 2 === 0);
            }
            this.createOpeningAtmosphere();
        }

        for (let x = OPENING_WORLD.routeOffsetX + 320; x <= OPENING_WORLD.routeOffsetX + 5440; x += 640)
        {
            this.add.image(x, 520, 'background-access').setDepth(-3);
        }

        this.add.image(GREYBOX_WORLD.arena.x, 520, 'background-arena').setDepth(-3);
        this.add.image(GREYBOX_WORLD.revelation.x, 520, 'background-reveal').setDepth(-3);
    }

    /**
     * Fondo temporal deliberadamente sobrio para el precipicio. La ilustración
     * anterior se conserva en assets, pero no se compone en runtime hasta que
     * cada capa pueda encajar sin cortes con el plano jugable.
     */
    private createStablePrecipiceBackdrop (): void
    {
        this.add.rectangle(720, 360, 1440, 720, 0x080d13).setDepth(-6);

        for (const [x, width, alpha] of [[84, 74, 0.34], [310, 118, 0.22], [650, 62, 0.3], [1040, 146, 0.2], [1320, 82, 0.28]] as const)
        {
            this.add.rectangle(x, 294, width, 548, 0x17232d, alpha).setDepth(-5);
            this.add.rectangle(x + (width / 3), 300, 5, 510, 0x5d7280, alpha * 0.35).setDepth(-4);
        }

        for (const [x, y, width] of [[170, 206, 230], [530, 150, 178], [940, 242, 260], [1240, 176, 160]] as const)
        {
            this.add.rectangle(x, y, width, 8, 0x263743, 0.48).setDepth(-4);
        }

        for (const x of [230, 500, 810, 1150])
        {
            this.add.rectangle(x, 365, 96, 420, 0x99b2be, 0.025).setDepth(-3);
        }
    }

    private createOpeningAtmosphere (): void
    {
        for (let x = 128; x < OPENING_WORLD.width; x += 256)
        {
            const isCommunity = x >= OPENING_WORLD.communityStartX && x < OPENING_WORLD.bridgeStartX;
            const light = this.add.rectangle(
                x,
                isCommunity ? 360 : 300,
                isCommunity ? 3 : 2,
                isCommunity ? 76 : 124,
                isCommunity ? 0x80c5cc : 0x91a9b8,
                isCommunity ? 0.08 : 0.035
            ).setDepth(-2);
            this.tweens.add({
                targets: light,
                alpha: isCommunity ? 0.14 : 0.065,
                duration: 1200 + (x % 700),
                yoyo: true,
                repeat: -1
            });
        }
    }

    private createOpeningAnimations (): void
    {
        const create = (key: string, start: number, end: number, frameRate: number, repeat = -1): void => {
            if (!this.anims.exists(key))
            {
                this.anims.create({
                    key,
                    frames: this.anims.generateFrameNumbers('opening-characters', { start, end }),
                    frameRate,
                    repeat
                });
            }
        };

        create('opening-npc-cultivator', 80, 83, 3);
        create('opening-npc-technician', 84, 87, 3);
        create('opening-npc-watcher', 88, 91, 3);

        if (!this.anims.exists('opening-vapor'))
        {
            this.anims.create({
                key: 'opening-vapor',
                frames: this.anims.generateFrameNumbers('opening-pressure-vapor', { start: 0, end: 5 }),
                frameRate: 8,
                repeat: -1
            });
        }
    }

    private createOpening (): void
    {
        this.openingSequence = new OpeningSequenceController((beat) => {
            if (beat === 'community')
            {
                this.progression?.reach('community');
            }
            else if (beat === 'bridge')
            {
                this.progression?.reach('bridge');
            }
        });
        this.openingPlatforms = OPENING_PLATFORMS.map((platform) => this.createOpeningPlatform(platform));
        this.westAirlock = new Airlock(
            this,
            OPENING_WORLD.westAirlock.panelX,
            OPENING_WORLD.westAirlock.outerDoorX,
            OPENING_WORLD.westAirlock.chamberX,
            OPENING_WORLD.westAirlock.innerDoorX,
            OPENING_WORLD.westAirlock.exitX,
            OPENING_WORLD.westAirlock.y,
            'open'
        );
        this.eastAirlock = new Airlock(
            this,
            OPENING_WORLD.eastAirlock.panelX,
            OPENING_WORLD.eastAirlock.outerDoorX,
            OPENING_WORLD.eastAirlock.chamberX,
            OPENING_WORLD.eastAirlock.innerDoorX,
            OPENING_WORLD.eastAirlock.exitX,
            OPENING_WORLD.eastAirlock.y,
            'sealed'
        );
        this.openingNpcs = OPENING_NPCS.map((npc) => new CommunityNpc(this, npc.id, npc.x, npc.y));
        OPENING_AMBIENT_NPCS.forEach((npc, index) => {
            const sprite = this.add.sprite(npc.x, npc.y, 'opening-characters', npc.frame).setDepth(4);
            this.tweens.add({
                targets: sprite,
                y: npc.y - 1,
                duration: 950 + (index * 140),
                yoyo: true,
                repeat: -1
            });
        });
        this.add.image(OPENING_WORLD.evidenceX, 584, 'opening-trail-evidence').setDepth(5);
        this.interactionPrompt = this.add.text(OPENING_WORLD.evidenceX, 526, 'E', {
            color: '#d5e5df',
            backgroundColor: '#111a20',
            fontFamily: 'monospace',
            fontSize: '11px',
            padding: { x: 4, y: 2 }
        }).setOrigin(0.5).setDepth(10).setVisible(false);
    }

    private createOpeningPlatform (platform: OpeningPlatform): GameObjects.Rectangle
    {
        this.add.tileSprite(platform.x, platform.y - (platform.height / 2) + 12, platform.width, 24, 'environment-catwalk')
            .setDepth(2)
            .setTint(platform.surface === 'community' ? 0x8b8f72 : 0x65727c);
        const collider = this.add.rectangle(platform.x, platform.y, platform.width, platform.height, 0, 0);
        this.physics.add.existing(collider, true);
        return collider;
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

        this.setGameplayHudVisible(this.openingComplete);
    }

    private updateOpening (_time: number): void
    {
        if (this.openingSequence === undefined || this.openingSequence.isComplete)
        {
            return;
        }

        if (this.player.hasMovementInput)
        {
            this.openingAudio?.start();
        }

        const playerX = this.player.x;
        this.openingAudio?.setZone(getOpeningZone(playerX));
        this.openingAudio?.updateFootsteps(
            _time,
            this.player.state === 'run' && Math.abs(this.player.body.velocity.x) > 30
        );

        if (this.openingSequence.currentBeat === 'seated' && this.player.hasMovementInput)
        {
            this.openingSequence.reach('westExterior');
            this.time.delayedCall(980, () => this.player.resumeExploration());
            return;
        }

        if (this.player.controlMode !== 'exploration')
        {
            this.hideOpeningPrompts();
            return;
        }

        if (playerX <= OPENING_WORLD.cliffEdgeX + 18 && this.player.body.velocity.x < 0 && !this.edgeRefusalPending)
        {
            this.edgeRefusalPending = true;
            this.player.setControlMode('locked', 'edgeRefusal');
            this.player.setX(OPENING_WORLD.cliffEdgeX + 18);
            this.time.delayedCall(780, () => {
                this.player.setX(OPENING_WORLD.cliffEdgeX + 32);
                this.player.resumeExploration();
                this.edgeRefusalPending = false;
            });
            return;
        }

        const westAvailable = this.openingSequence.currentBeat === 'westExterior';
        const eastAvailable = this.eastExitUnlocked && this.openingSequence.currentBeat === 'rendezvous';

        if (westAvailable && playerX > OPENING_WORLD.westAirlock.panelX + 44)
        {
            this.player.setX(OPENING_WORLD.westAirlock.panelX + 44);
        }

        if (
            this.openingSequence.currentBeat === 'rendezvous'
            && playerX > OPENING_WORLD.eastAirlock.panelX + 44
            && playerX < OPENING_WORLD.bridgeStartX
        )
        {
            this.player.setX(OPENING_WORLD.eastAirlock.panelX + 44);
        }

        this.westAirlock?.updatePrompt(playerX, westAvailable);
        this.eastAirlock?.updatePrompt(playerX, eastAvailable);
        this.openingNpcs.forEach((npc) => npc.updatePrompt(
            playerX,
            !this.dialogue.isActive && (npc.id !== 'watcher' || !this.eastExitUnlocked)
        ));

        const evidenceAvailable = playerX >= OPENING_WORLD.evidenceX - 72 && !this.evidenceTriggered;
        this.interactionPrompt.setVisible(false);

        if (evidenceAvailable)
        {
            this.triggerOpeningEvidence();
            return;
        }

        if (!this.player.isInteractJustPressed)
        {
            return;
        }

        if (westAvailable && this.westAirlock?.isInRange(playerX))
        {
            this.openingSequence.reach('westAirlock');
            this.openingAudio?.playMechanicalTick(78);
            this.westAirlock.activate(this.player, () => this.openingSequence?.reach('community'));
            return;
        }

        const npc = this.openingNpcs.find((candidate) => candidate.isInRange(playerX));
        if (npc !== undefined)
        {
            this.startDialogue(npc.dialogue, () => {
                if (npc.id === 'watcher')
                {
                    this.eastExitUnlocked = true;
                    this.openingSequence?.reach('rendezvous');
                }
            });
            return;
        }

        if (eastAvailable && this.eastAirlock?.isInRange(playerX))
        {
            this.openingSequence.reach('eastAirlock');
            this.openingAudio?.playMechanicalTick(70);
            this.eastAirlock.activate(this.player, () => {
                this.openingSequence?.reach('bridge');
                this.cameras.main.setFollowOffset(80, -24);
            });
            return;
        }

    }

    private startDialogue (dialogue: DialogueSequence, onComplete: () => void): void
    {
        if (!this.dialogue.start(dialogue, () => {
            this.player.resumeExploration();
            onComplete();
        }))
        {
            return;
        }

        this.player.setControlMode('dialogue', 'dialogue');
        this.hideOpeningPrompts();
    }

    private triggerOpeningEvidence (): void
    {
        this.evidenceTriggered = true;
        this.interactionPrompt.setVisible(false);
        this.startDialogue({
            required: true,
            lines: [
                { speaker: 'EXPLORADOR', text: 'Dos rastros de botas. Entre ellos, una marca que no pertenece a ningún traje.' },
                { speaker: 'EXPLORADOR', text: 'Fueron por aquí.' }
            ]
        }, () => this.completeOpening());
    }

    private completeOpening (): void
    {
        this.openingSequence?.reach('complete');
        this.openingComplete = true;
        this.player.setCombatEnabled(true);
        this.setGameplayHudVisible(true);
        this.progression.reach('prologue');
        this.cameras.main.setFollowOffset(CAMERA_TUNING.lookAhead, 0);
        this.openingAudio?.destroy();
    }

    private hideOpeningPrompts (): void
    {
        this.westAirlock?.updatePrompt(this.player.x, false);
        this.eastAirlock?.updatePrompt(this.player.x, false);
        this.openingNpcs.forEach((npc) => npc.updatePrompt(this.player.x, false));
        this.interactionPrompt?.setVisible(false);
    }

    private setGameplayHudVisible (visible: boolean): void
    {
        this.routeText?.setVisible(visible);
        this.healthSegments?.forEach((segment) => segment.setVisible(visible));
        if (!visible)
        {
            this.bossHealthBack?.setVisible(false);
            this.bossHealthFill?.setVisible(false);
        }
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
            this.scene.restart({ escapedPrologue: true, openingComplete: true });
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

        if (playerX >= OPENING_WORLD.routeOffsetX + 2400)
        {
            this.progression.reach('exploration');
        }

        if (playerX >= OPENING_WORLD.routeOffsetX + 3900)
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
