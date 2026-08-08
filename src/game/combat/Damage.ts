export type DamageDirection = -1 | 1;

export interface DamagePayload
{
    amount: number;
    direction: DamageDirection;
    knockbackX: number;
    knockbackY: number;
}
