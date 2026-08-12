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
    }

    create ()
    {
        this.scene.start('DemoScene');
    }
}
