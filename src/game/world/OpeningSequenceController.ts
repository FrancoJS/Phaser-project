import { OpeningBeat } from './openingLayout';

const OPENING_BEATS: readonly OpeningBeat[] = [
    'seated',
    'westExterior',
    'westAirlock',
    'community',
    'rendezvous',
    'eastAirlock',
    'bridge',
    'complete'
];

export class OpeningSequenceController
{
    private beatIndex = 0;

    constructor (private readonly onBeatChanged: (beat: OpeningBeat) => void)
    {
    }

    reach (beat: OpeningBeat): boolean
    {
        const nextIndex = OPENING_BEATS.indexOf(beat);

        if (nextIndex <= this.beatIndex)
        {
            return false;
        }

        this.beatIndex = nextIndex;
        this.onBeatChanged(this.currentBeat);
        return true;
    }

    get currentBeat (): OpeningBeat
    {
        return OPENING_BEATS[this.beatIndex];
    }

    get isComplete (): boolean
    {
        return this.currentBeat === 'complete';
    }
}
