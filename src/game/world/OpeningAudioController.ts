import { Scene, Sound } from 'phaser';
import { OpeningZone } from './openingLayout';

export class OpeningAudioController
{
    private context: AudioContext | undefined;
    private master: GainNode | undefined;
    private hum: OscillatorNode | undefined;
    private humGain: GainNode | undefined;
    private air: AudioBufferSourceNode | undefined;
    private airFilter: BiquadFilterNode | undefined;
    private airGain: GainNode | undefined;
    private currentZone: OpeningZone = 'precipice';
    private started = false;
    private nextStepAt = 0;

    constructor (private readonly scene: Scene)
    {
        scene.events.once('shutdown', () => this.destroy());
        scene.events.once('destroy', () => this.destroy());
    }

    start (): void
    {
        if (this.started || !(this.scene.sound instanceof Sound.WebAudioSoundManager))
        {
            return;
        }

        this.context = this.scene.sound.context;
        if (this.context.state !== 'running')
        {
            return;
        }

        this.master = this.context.createGain();
        this.humGain = this.context.createGain();
        this.hum = this.context.createOscillator();
        this.air = this.context.createBufferSource();
        this.airFilter = this.context.createBiquadFilter();
        this.airGain = this.context.createGain();
        this.master.gain.value = 0.18;
        this.hum.type = 'sine';
        this.hum.frequency.value = 38;
        this.humGain.gain.value = 0.025;
        const sampleRate = this.context.sampleRate;
        const noiseBuffer = this.context.createBuffer(1, sampleRate * 2, sampleRate);
        const channel = noiseBuffer.getChannelData(0);
        for (let index = 0; index < channel.length; index += 1)
        {
            channel[index] = (Math.random() * 2) - 1;
        }
        this.air.buffer = noiseBuffer;
        this.air.loop = true;
        this.airFilter.type = 'lowpass';
        this.airFilter.frequency.value = 240;
        this.airGain.gain.value = 0.016;
        this.hum.connect(this.humGain);
        this.humGain.connect(this.master);
        this.air.connect(this.airFilter);
        this.airFilter.connect(this.airGain);
        this.airGain.connect(this.master);
        this.master.connect(this.scene.sound.destination);
        this.hum.start();
        this.air.start();
        this.started = true;
    }

    setZone (zone: OpeningZone): void
    {
        if (zone === this.currentZone)
        {
            return;
        }

        this.currentZone = zone;
        if (
            !this.started
            || this.context === undefined
            || this.hum === undefined
            || this.humGain === undefined
            || this.airFilter === undefined
            || this.airGain === undefined
        )
        {
            return;
        }

        const now = this.context.currentTime;
        const frequency = zone === 'community' ? 55 : zone === 'bridge' ? 31 : 38;
        const gain = zone === 'community' ? 0.015 : zone === 'bridge' ? 0.035 : 0.025;
        this.hum.frequency.linearRampToValueAtTime(frequency, now + 0.8);
        this.humGain.gain.linearRampToValueAtTime(gain, now + 0.8);
        this.airFilter.frequency.linearRampToValueAtTime(zone === 'community' ? 520 : 210, now + 0.8);
        this.airGain.gain.linearRampToValueAtTime(zone === 'community' ? 0.008 : 0.024, now + 0.8);
        this.playMechanicalTick(zone === 'community' ? 170 : 92);
    }

    updateFootsteps (time: number, moving: boolean): void
    {
        if (!moving || time < this.nextStepAt)
        {
            return;
        }

        this.nextStepAt = time + 330;
        this.playMechanicalTick(this.currentZone === 'community' ? 205 : 128);
    }

    playMechanicalTick (frequency = 110): void
    {
        if (!this.started || this.context === undefined || this.master === undefined)
        {
            return;
        }

        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();
        const now = this.context.currentTime;
        oscillator.type = 'triangle';
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        oscillator.connect(gain);
        gain.connect(this.master);
        oscillator.start(now);
        oscillator.stop(now + 0.24);
    }

    destroy (): void
    {
        if (!this.started)
        {
            return;
        }

        this.hum?.stop();
        this.air?.stop();
        this.hum?.disconnect();
        this.humGain?.disconnect();
        this.air?.disconnect();
        this.airFilter?.disconnect();
        this.airGain?.disconnect();
        this.master?.disconnect();
        this.started = false;
    }
}
