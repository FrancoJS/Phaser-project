export interface GreyboxPlatform
{
    x: number;
    y: number;
    width: number;
    height: number;
}

export const GREYBOX_WORLD = {
    width: 7600,
    height: 720,
    playerSpawn: {
        x: 120,
        y: 520
    },
    postPrologueSpawn: {
        x: 900,
        y: 520
    },
    creatureSpawn: {
        x: 300,
        y: 520
    },
    prologueGate: {
        x: 430,
        y: 500,
        width: 32,
        height: 160
    },
    guardianEncounter: {
        x: 650,
        y: 430
    },
    dangerSignal: {
        x: 1380,
        y: 526
    },
    firstEnemySpawn: {
        x: 1680,
        y: 548
    },
    checkpoint: {
        x: 5460,
        y: 540
    },
    arena: {
        x: 6300,
        y: 540
    },
    arenaGate: {
        x: 6000,
        y: 500
    },
    arenaExitGate: {
        x: 6680,
        y: 500
    },
    revelation: {
        x: 7160,
        y: 390
    }
} as const;

export const GREYBOX_PLATFORMS: readonly GreyboxPlatform[] = [
    { x: 3800, y: 650, width: 7600, height: 140 },
    { x: 340, y: 520, width: 200, height: 24 },
    { x: 1040, y: 480, width: 220, height: 24 },
    { x: 1320, y: 520, width: 180, height: 24 },
    { x: 1580, y: 460, width: 160, height: 24 },
    { x: 1820, y: 410, width: 180, height: 24 },
    { x: 2120, y: 480, width: 220, height: 24 },
    { x: 2420, y: 520, width: 180, height: 24 },
    { x: 2660, y: 460, width: 160, height: 24 },
    { x: 2880, y: 400, width: 180, height: 24 },
    { x: 3120, y: 460, width: 160, height: 24 },
    { x: 3400, y: 520, width: 260, height: 24 },
    { x: 3720, y: 470, width: 180, height: 24 },
    { x: 4040, y: 520, width: 240, height: 24 },
    { x: 4340, y: 470, width: 200, height: 24 },
    { x: 4660, y: 500, width: 180, height: 24 },
    { x: 4920, y: 440, width: 150, height: 24 },
    { x: 5160, y: 500, width: 180, height: 24 },
    { x: 5900, y: 500, width: 320, height: 24 },
    { x: 6340, y: 568, width: 600, height: 24 },
    { x: 7000, y: 520, width: 340, height: 24 }
];
