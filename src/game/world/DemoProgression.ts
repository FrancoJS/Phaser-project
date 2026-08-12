export type DemoBeat =
    | 'opening'
    | 'community'
    | 'bridge'
    | 'prologue'
    | 'entry'
    | 'danger'
    | 'firstEnemy'
    | 'exploration'
    | 'pursuit'
    | 'checkpoint'
    | 'arena'
    | 'revelation';

export interface CheckpointSnapshot
{
    spawnX: number;
    spawnY: number;
}

const DEMO_BEATS: readonly DemoBeat[] = [
    'opening',
    'community',
    'bridge',
    'prologue',
    'entry',
    'danger',
    'firstEnemy',
    'exploration',
    'pursuit',
    'checkpoint',
    'arena',
    'revelation'
];

export class DemoProgression
{
    private currentBeatIndex = 0;

    constructor (private readonly onBeatChanged: (beat: DemoBeat) => void)
    {
    }

    reach (beat: DemoBeat): boolean
    {
        const nextBeatIndex = DEMO_BEATS.indexOf(beat);

        if (nextBeatIndex <= this.currentBeatIndex)
        {
            return false;
        }

        this.currentBeatIndex = nextBeatIndex;
        this.onBeatChanged(beat);
        return true;
    }

    restoreFromCheckpoint (): void
    {
        this.currentBeatIndex = DEMO_BEATS.indexOf('checkpoint');
        this.onBeatChanged(this.currentBeat);
    }

    get currentBeat (): DemoBeat
    {
        return DEMO_BEATS[this.currentBeatIndex];
    }
}
