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
    targetMaxHealth: 3,
    targetContactDamage: 1,
    targetHitFlashMs: 80,
    targetRespawnMs: 900,
    impactShakeDurationMs: 45,
    impactShakeIntensity: 0.002,
    feedbackToneDurationMs: 55,
    hitToneFrequency: 220,
    hurtToneFrequency: 110
} as const;
