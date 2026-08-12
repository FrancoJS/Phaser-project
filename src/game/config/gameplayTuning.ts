export const PLAYER_TUNING = {
    visualWidth: 36,
    visualHeight: 52,
    colliderWidth: 22,
    colliderHeight: 40,
    maxSpeed: 160,
    groundAcceleration: 1200,
    groundDeceleration: 1600,
    airAcceleration: 900,
    airDeceleration: 300,
    jumpVelocity: -420,
    jumpCutVelocity: -180,
    maxFallSpeed: 700,
    coyoteTimeMs: 100,
    jumpBufferMs: 120
} as const;

export const CAMERA_TUNING = {
    deadzoneWidth: 160,
    deadzoneHeight: 80,
    lerpX: 0.12,
    lerpY: 0.12,
    lookAhead: 48
} as const;

export const DEBUG_TUNING = {
    startsEnabled: false
} as const;

export const COMBAT_TUNING = {
    playerMaxHealth: 3,
    playerAttackDamage: 1,
    attackWidth: 38,
    attackHeight: 28,
    attackOffsetX: 34,
    attackDurationMs: 160,
    attackCooldownMs: 260,
    hurtDurationMs: 180,
    invulnerabilityMs: 650,
    hurtKnockbackX: 220,
    hurtKnockbackY: -180,
    deathRestartMs: 750,
    impactShakeDurationMs: 45,
    impactShakeIntensity: 0.002,
    feedbackToneDurationMs: 55,
    hitToneFrequency: 220,
    hurtToneFrequency: 110
} as const;

export const FUSED_WORKER_TUNING = {
    visualWidth: 46,
    visualHeight: 64,
    colliderWidth: 30,
    colliderHeight: 48,
    maxHealth: 3,
    detectionRange: 250,
    attackRange: 58,
    attackVerticalTolerance: 52,
    moveSpeed: 72,
    moveAcceleration: 700,
    moveDeceleration: 1000,
    windupMs: 460,
    attackMs: 180,
    recoveryMs: 460,
    hitReactionMs: 160,
    lungeSpeed: 130,
    strikeWidth: 44,
    strikeHeight: 32,
    strikeOffsetX: 38,
    damage: 1,
    knockbackX: 240,
    knockbackY: -190
} as const;

export const DANGER_SIGNAL_TUNING = {
    activationOffsetX: -40,
    pulsePeriodMs: 680
} as const;

export const PROLOGUE_TUNING = {
    creaturePulsePeriodMs: 640,
    rescueDelayMs: 620
} as const;

export const GUARDIAN_TUNING = {
    visualWidth: 140,
    visualHeight: 180,
    colliderWidth: 100,
    colliderHeight: 160,
    maxHealth: 10,
    arenaFloorY: 466,
    approachMs: 700,
    recoveryMs: 620,
    hitReactionMs: 130,
    strikeWindupMs: 560,
    strikeActiveMs: 180,
    strikeWidth: 156,
    strikeHeight: 76,
    strikeOffsetX: 126,
    pulseWindupMs: 720,
    pulseActiveMs: 210,
    pulseWidth: 190,
    pulseHeight: 48,
    pulseY: 530,
    chargeWindupMs: 520,
    chargeActiveMs: 460,
    chargeSpeed: 230,
    chargeWidth: 124,
    chargeHeight: 92,
    chargeOffsetX: 112,
    damage: 1,
    knockbackX: 280,
    knockbackY: -220,
    arenaGateWidth: 32,
    arenaGateHeight: 160,
    bossHudWidth: 144,
    bossHudHeight: 7
} as const;
