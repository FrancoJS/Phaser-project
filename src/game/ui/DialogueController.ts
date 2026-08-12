import { GameObjects, Input, Scene } from 'phaser';

export interface DialogueLine
{
    speaker: string;
    text: string;
}

export interface DialogueSequence
{
    lines: readonly DialogueLine[];
    required: boolean;
}

export class DialogueController
{
    private readonly backdrop: GameObjects.Rectangle;
    private readonly speakerText: GameObjects.Text;
    private readonly bodyText: GameObjects.Text;
    private readonly continueText: GameObjects.Text;
    private readonly advanceKeys: Phaser.Input.Keyboard.Key[];
    private readonly cancelKey: Phaser.Input.Keyboard.Key;
    private sequence: DialogueSequence | undefined;
    private lineIndex = 0;
    private onComplete: (() => void) | undefined;

    constructor (scene: Scene)
    {
        this.backdrop = scene.add.rectangle(320, 318, 600, 72, 0x071016, 0.94)
            .setStrokeStyle(2, 0x73818b)
            .setDepth(50)
            .setScrollFactor(0)
            .setVisible(false);
        this.speakerText = scene.add.text(34, 288, '', {
            color: '#9ed3d6',
            fontFamily: 'monospace',
            fontSize: '10px'
        }).setDepth(51).setScrollFactor(0).setVisible(false);
        this.bodyText = scene.add.text(34, 305, '', {
            color: '#e1e6df',
            fontFamily: 'monospace',
            fontSize: '12px',
            lineSpacing: 4,
            wordWrap: { width: 548 }
        }).setDepth(51).setScrollFactor(0).setVisible(false);
        this.continueText = scene.add.text(606, 340, 'E  ›', {
            color: '#91a0a8',
            fontFamily: 'monospace',
            fontSize: '10px'
        }).setOrigin(1, 1).setDepth(51).setScrollFactor(0).setVisible(false);

        const keyboard = scene.input.keyboard;
        if (keyboard === null)
        {
            throw new Error('Keyboard input is required for dialogue.');
        }

        this.advanceKeys = [
            keyboard.addKey(Input.Keyboard.KeyCodes.E),
            keyboard.addKey(Input.Keyboard.KeyCodes.SPACE),
            keyboard.addKey(Input.Keyboard.KeyCodes.ENTER)
        ];
        this.cancelKey = keyboard.addKey(Input.Keyboard.KeyCodes.ESC);
    }

    start (sequence: DialogueSequence, onComplete: () => void): boolean
    {
        if (this.sequence !== undefined)
        {
            return false;
        }

        this.sequence = sequence;
        this.lineIndex = 0;
        this.onComplete = onComplete;
        this.setVisible(true);
        this.renderLine();
        return true;
    }

    update (): void
    {
        if (this.sequence === undefined)
        {
            return;
        }

        if (this.advanceKeys.some((key) => Input.Keyboard.JustDown(key)))
        {
            this.lineIndex += 1;
            if (this.lineIndex >= this.sequence.lines.length)
            {
                this.finish();
                return;
            }
            this.renderLine();
        }
        else if (!this.sequence.required && Input.Keyboard.JustDown(this.cancelKey))
        {
            this.finish();
        }
    }

    get isActive (): boolean
    {
        return this.sequence !== undefined;
    }

    private renderLine (): void
    {
        const line = this.sequence?.lines[this.lineIndex];
        if (line === undefined)
        {
            return;
        }

        this.speakerText.setText(line.speaker);
        this.bodyText.setText(line.text);
    }

    private finish (): void
    {
        const callback = this.onComplete;
        this.sequence = undefined;
        this.onComplete = undefined;
        this.setVisible(false);
        callback?.();
    }

    private setVisible (visible: boolean): void
    {
        [this.backdrop, this.speakerText, this.bodyText, this.continueText]
            .forEach((object) => object.setVisible(visible));
    }
}
