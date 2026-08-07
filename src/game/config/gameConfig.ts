import { AUTO, Scale } from 'phaser';
import { Boot } from '../scenes/Boot';
import { DemoScene } from '../scenes/DemoScene';
import { Preloader } from '../scenes/Preloader';

export const gameConfig: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    width: 640,
    height: 360,
    backgroundColor: '#08090c',
    pixelArt: true,
    roundPixels: true,
    scale: {
        mode: Scale.FIT,
        autoCenter: Scale.CENTER_BOTH,
        width: 640,
        height: 360
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: {
                x: 0,
                y: 1200
            },
            debug: false
        }
    },
    scene: [Boot, Preloader, DemoScene]
};
