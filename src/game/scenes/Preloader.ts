import { Scene } from 'phaser';

export class Preloader extends Scene
{
    constructor ()
    {
        super('Preloader');
    }

    preload (): void
    {
        this.load.image('background-access', 'assets/backgrounds/access-corridor.png');
        this.load.image('background-arena', 'assets/backgrounds/guardian-chamber.png');
        this.load.image('background-reveal', 'assets/backgrounds/megastructure-reveal.png');
        this.load.image('player-explorer', 'assets/player/explorer-idle.png');
        this.load.image('enemy-fused-worker', 'assets/enemies/fused-worker.png');
        this.load.image('boss-vigilance-guardian', 'assets/bosses/vigilance-guardian.png');
        this.load.image('creature-door-guide', 'assets/creatures/door-creature.png');
        this.load.image('environment-catwalk', 'assets/environment/catwalk-tile.png');
        this.load.image('environment-security-gate', 'assets/environment/security-gate.png');
        this.load.image('environment-danger-signal', 'assets/environment/danger-signal.png');
        this.load.image('environment-checkpoint', 'assets/environment/checkpoint-relay.png');
        this.load.image('opening-background-community', 'assets/opening/backgrounds/community.png');
        this.load.image('opening-background-bridge', 'assets/opening/backgrounds/east-bridge.png');
        this.load.spritesheet('opening-characters', 'assets/opening/characters/opening-characters.png', {
            frameWidth: 48,
            frameHeight: 64
        });
        this.load.image('opening-airlock-chamber', 'assets/opening/environment/airlock-chamber-v2.png');
        this.load.spritesheet('opening-airlock-door', 'assets/opening/environment/airlock-door-v2.png', {
            frameWidth: 64,
            frameHeight: 160
        });
        this.load.spritesheet('opening-pressure-vapor', 'assets/opening/environment/airlock-vapor-v2.png', {
            frameWidth: 128,
            frameHeight: 128
        });
        this.load.image('opening-interaction-panel', 'assets/opening/environment/interaction-panel.png');
        this.load.image('opening-trail-evidence', 'assets/opening/environment/trail-evidence.png');
    }

    create ()
    {
        this.scene.start('DemoScene');
    }
}
