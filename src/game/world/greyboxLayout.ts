export interface GreyboxPlatform
{
    x: number;
    y: number;
    width: number;
    height: number;
}

export const GREYBOX_WORLD = {
    width: 2240,
    height: 720,
    playerSpawn: {
        x: 120,
        y: 520
    },
    combatTargetSpawn: {
        x: 500,
        y: 550
    }
} as const;

export const GREYBOX_PLATFORMS: readonly GreyboxPlatform[] = [
    { x: 1120, y: 650, width: 2240, height: 140 },
    { x: 340, y: 520, width: 200, height: 24 },
    { x: 620, y: 460, width: 160, height: 24 },
    { x: 860, y: 410, width: 180, height: 24 },
    { x: 1120, y: 480, width: 220, height: 24 },
    { x: 1410, y: 430, width: 180, height: 24 },
    { x: 1710, y: 510, width: 220, height: 24 },
    { x: 1960, y: 440, width: 180, height: 24 }
];
