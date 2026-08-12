import { Input, Scene } from 'phaser';

export class PlayerInput
{
    private readonly left: Phaser.Input.Keyboard.Key;
    private readonly alternateLeft: Phaser.Input.Keyboard.Key;
    private readonly right: Phaser.Input.Keyboard.Key;
    private readonly alternateRight: Phaser.Input.Keyboard.Key;
    private readonly jump: Phaser.Input.Keyboard.Key;
    private readonly attack: Phaser.Input.Keyboard.Key;
    private readonly interact: Phaser.Input.Keyboard.Key;
    private readonly crouch: Phaser.Input.Keyboard.Key;
    private readonly alternateCrouch: Phaser.Input.Keyboard.Key;

    constructor (scene: Scene)
    {
        const keyboard = scene.input.keyboard;

        if (keyboard === null)
        {
            throw new Error('Keyboard input is required for the greybox controller.');
        }

        this.left = keyboard.addKey(Input.Keyboard.KeyCodes.A);
        this.alternateLeft = keyboard.addKey(Input.Keyboard.KeyCodes.LEFT);
        this.right = keyboard.addKey(Input.Keyboard.KeyCodes.D);
        this.alternateRight = keyboard.addKey(Input.Keyboard.KeyCodes.RIGHT);
        this.jump = keyboard.addKey(Input.Keyboard.KeyCodes.SPACE);
        this.attack = keyboard.addKey(Input.Keyboard.KeyCodes.J);
        this.interact = keyboard.addKey(Input.Keyboard.KeyCodes.E);
        this.crouch = keyboard.addKey(Input.Keyboard.KeyCodes.S);
        this.alternateCrouch = keyboard.addKey(Input.Keyboard.KeyCodes.DOWN);
    }

    getMoveAxis (): number
    {
        const moveLeft = this.left.isDown || this.alternateLeft.isDown;
        const moveRight = this.right.isDown || this.alternateRight.isDown;

        if (moveLeft === moveRight)
        {
            return 0;
        }

        return moveLeft ? -1 : 1;
    }

    isJumpJustPressed (): boolean
    {
        return Input.Keyboard.JustDown(this.jump);
    }

    isJumpJustReleased (): boolean
    {
        return Input.Keyboard.JustUp(this.jump);
    }

    isAttackJustPressed (): boolean
    {
        return Input.Keyboard.JustDown(this.attack);
    }

    isInteractJustPressed (): boolean
    {
        return Input.Keyboard.JustDown(this.interact);
    }

    get isCrouchDown (): boolean
    {
        return this.crouch.isDown || this.alternateCrouch.isDown;
    }

    get hasMovementInput (): boolean
    {
        return this.left.isDown
            || this.alternateLeft.isDown
            || this.right.isDown
            || this.alternateRight.isDown;
    }
}
