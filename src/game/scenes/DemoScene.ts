import { Scene } from 'phaser';

export class DemoScene extends Scene
{
    constructor ()
    {
        super('DemoScene');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor('#08090c');
    }
}
