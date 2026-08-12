export type OpeningBeat =
    | 'seated'
    | 'westExterior'
    | 'westAirlock'
    | 'community'
    | 'rendezvous'
    | 'eastAirlock'
    | 'bridge'
    | 'complete';

export type OpeningZone = 'precipice' | 'community' | 'bridge';

export interface OpeningPlatform
{
    x: number;
    y: number;
    width: number;
    height: number;
    surface: 'exterior' | 'community';
}

export interface OpeningNpcPlacement
{
    id: 'cultivator' | 'technician' | 'watcher';
    x: number;
    y: number;
    required: boolean;
}

export const OPENING_WORLD = {
    width: 8640,
    height: 720,
    floorY: 650,
    playerSpawn: { x: 500, y: 548 },
    cliffEdgeX: 408,
    westAirlock: { panelX: 1016, outerDoorX: 1080, chamberX: 1240, innerDoorX: 1400, exitX: 1480, y: 512 },
    communityStartX: 1440,
    communityEndX: 5120,
    rendezvousX: 5180,
    eastAirlock: { panelX: 5480, outerDoorX: 5544, chamberX: 5704, innerDoorX: 5864, exitX: 5944, y: 512 },
    bridgeStartX: 5920,
    evidenceX: 8280,
    routeOffsetX: 8640
} as const;

export const OPENING_PLATFORMS: readonly OpeningPlatform[] = [
    { x: 704, y: 650, width: 592, height: 140, surface: 'exterior' },
    { x: 1220, y: 650, width: 440, height: 140, surface: 'exterior' },
    { x: 3280, y: 650, width: 3840, height: 140, surface: 'community' },
    { x: 5680, y: 650, width: 960, height: 140, surface: 'community' },
    { x: 7120, y: 650, width: 2560, height: 140, surface: 'exterior' },
    { x: 8480, y: 650, width: 320, height: 140, surface: 'exterior' }
];

export const OPENING_NPCS: readonly OpeningNpcPlacement[] = [
    { id: 'cultivator', x: 2140, y: 558, required: false },
    { id: 'technician', x: 3520, y: 558, required: false },
    { id: 'watcher', x: 5160, y: 558, required: true }
];

export const OPENING_AMBIENT_NPCS = [
    { frame: 92, x: 1740, y: 558 },
    { frame: 93, x: 2860, y: 558 },
    { frame: 94, x: 4220, y: 558 },
    { frame: 95, x: 4280, y: 558 }
] as const;

export function getOpeningZone (x: number): OpeningZone
{
    if (x < OPENING_WORLD.communityStartX)
    {
        return 'precipice';
    }

    if (x < OPENING_WORLD.bridgeStartX)
    {
        return 'community';
    }

    return 'bridge';
}
