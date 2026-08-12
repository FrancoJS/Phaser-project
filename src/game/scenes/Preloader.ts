import { Scene } from 'phaser';

export class Preloader extends Scene
{
    constructor ()
    {
        super('Preloader');
    }

    preload (): void
    {
        this.load.spritesheet('player-protagonist-v2', 'assets/player/protagonist-v2.png', {
            frameWidth: 80,
            frameHeight: 80
        });
    }

    create ()
    {
        this.scene.start('DemoScene');
    }
}
