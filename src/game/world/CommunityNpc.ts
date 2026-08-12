import { GameObjects, Scene } from 'phaser';
import { DialogueSequence } from '../ui/DialogueController';

const NPC_DIALOGUES: Record<string, DialogueSequence> = {
    cultivator: {
        required: false,
        lines: [
            { speaker: 'CULTIVADORA', text: 'Hoy la luz llegó limpia.' },
            { speaker: 'EXPLORADOR', text: 'Los proyectores siguen enteros.' },
            { speaker: 'CULTIVADORA', text: 'Mientras la Tierra nos dé cielo, aquí habrá cosecha.' }
        ]
    },
    technician: {
        required: false,
        lines: [
            { speaker: 'TÉCNICO', text: 'El polvo negro volvió a entrar con tu traje.' },
            { speaker: 'EXPLORADOR', text: 'El sello aguantó.' },
            { speaker: 'TÉCNICO', text: 'Que siga haciéndolo. Afuera nada respira como nosotros.' }
        ]
    },
    watcher: {
        required: true,
        lines: [
            { speaker: 'VIGÍA', text: 'Llegas tarde. El sensor del puente marcó movimiento.' },
            { speaker: 'EXPLORADOR', text: 'Al otro lado no quedan rutas abiertas.' },
            { speaker: 'VIGÍA', text: 'Una respondió. Tus dos compañeros se adelantaron. Dijeron que los alcanzarías.' },
            { speaker: 'REGISTRO', text: 'DOS TRAJES. RUTA ESTE. ALERTA: COMPUERTA SIN AUTORIZACIÓN.' }
        ]
    }
};

const NPC_FRAMES: Record<string, number> = {
    cultivator: 80,
    technician: 84,
    watcher: 88
};

export class CommunityNpc
{
    readonly sprite: GameObjects.Sprite;
    readonly dialogue: DialogueSequence;
    private readonly prompt: GameObjects.Text;

    constructor (
        scene: Scene,
        readonly id: 'cultivator' | 'technician' | 'watcher',
        x: number,
        y: number
    )
    {
        this.sprite = scene.add.sprite(x, y, 'opening-characters', NPC_FRAMES[id])
            .setDepth(4)
            .play(`opening-npc-${id}`);
        this.dialogue = NPC_DIALOGUES[id];
        this.prompt = scene.add.text(x, y - 54, 'E', {
            color: '#d5e5df',
            backgroundColor: '#111a20',
            fontFamily: 'monospace',
            fontSize: '11px',
            padding: { x: 4, y: 2 }
        }).setOrigin(0.5).setDepth(10).setVisible(false);
    }

    updatePrompt (playerX: number, available: boolean): void
    {
        this.prompt.setVisible(available && Math.abs(playerX - this.sprite.x) <= 62);
    }

    isInRange (playerX: number): boolean
    {
        return Math.abs(playerX - this.sprite.x) <= 62;
    }
}
