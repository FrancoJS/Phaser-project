import { OPENING_WORLD } from './openingLayout';

export interface GreyboxPlatform
{
    x: number;
    y: number;
    width: number;
    height: number;
}

export const GREYBOX_WORLD = {
    width: OPENING_WORLD.routeOffsetX + 7600,
    height: 720,
    playerSpawn: {
        x: OPENING_WORLD.routeOffsetX + 120,
        y: 520
    },
    postPrologueSpawn: {
        x: OPENING_WORLD.routeOffsetX + 900,
        y: 520
    },
    creatureSpawn: {
        x: OPENING_WORLD.routeOffsetX + 300,
        y: 520
    },
    prologueGate: {
        x: OPENING_WORLD.routeOffsetX + 430,
        y: 500,
        width: 32,
        height: 160
    },
    guardianEncounter: {
        x: OPENING_WORLD.routeOffsetX + 650,
        y: 430
    },
    dangerSignal: {
        x: OPENING_WORLD.routeOffsetX + 1380,
        y: 526
    },
    firstEnemySpawn: {
        x: OPENING_WORLD.routeOffsetX + 1680,
        y: 548
    },
    checkpoint: {
        x: OPENING_WORLD.routeOffsetX + 5460,
        y: 540
    },
    arena: {
        x: OPENING_WORLD.routeOffsetX + 6300,
        y: 540
    },
    arenaGate: {
        x: OPENING_WORLD.routeOffsetX + 6000,
        y: 500
    },
    arenaExitGate: {
        x: OPENING_WORLD.routeOffsetX + 6680,
        y: 500
    },
    revelation: {
        x: OPENING_WORLD.routeOffsetX + 7160,
        y: 390
    }
} as const;

export const GREYBOX_PLATFORMS: readonly GreyboxPlatform[] = [
    { x: OPENING_WORLD.routeOffsetX + 3800, y: 650, width: 7600, height: 140 },
    { x: OPENING_WORLD.routeOffsetX + 340, y: 520, width: 200, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 1040, y: 480, width: 220, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 1320, y: 520, width: 180, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 1580, y: 460, width: 160, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 1820, y: 410, width: 180, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 2120, y: 480, width: 220, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 2420, y: 520, width: 180, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 2660, y: 460, width: 160, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 2880, y: 400, width: 180, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 3120, y: 460, width: 160, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 3400, y: 520, width: 260, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 3720, y: 470, width: 180, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 4040, y: 520, width: 240, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 4340, y: 470, width: 200, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 4660, y: 500, width: 180, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 4920, y: 440, width: 150, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 5160, y: 500, width: 180, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 5900, y: 500, width: 320, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 6340, y: 568, width: 600, height: 24 },
    { x: OPENING_WORLD.routeOffsetX + 7000, y: 520, width: 340, height: 24 }
];
