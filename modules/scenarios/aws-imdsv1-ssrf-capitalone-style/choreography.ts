export type ImdsCutawayMode =
  | 'DESK_SSRF'
  | 'KEYCARD_DISPENSE'
  | 'VAULT_DRAIN'
  | 'OUTSIDE_ALARM'
  | 'IMDSV2_TURNSTILE';

export type ImdsStepCutawayInput = 'AUTO' | 'OPEN' | 'SEALED';

export interface ImdsChoreographyState {
  actIndex: 1 | 2 | 3 | 4 | 5;
  cutawayMode: ImdsCutawayMode;
  slipSlideProgress: number;
  kioskCutawayOpen: number;
  keycardDispenseProgress: number;
  vaultDrainProgress: number;
  outsideAlarmIntensity: number;
  turnstileLockDrop: number;
  imdsLocked: boolean;
}

export interface ImdsStep1State {
  phaseIndex: 0 | 1 | 2;
  cutawayOpen: number;
  slipForwardProgress: number;
  proxyRedirectPulse: number;
  roleNameEchoGlow: number;
}

export interface ImdsStep2State {
  phaseIndex: 0 | 1 | 2;
  cutawayOpen: number;
  kioskRequestProgress: number;
  keycardEjectHeight: number;
  tokenEnvelopeGlow: number;
}

export interface ImdsStep3State {
  phaseIndex: 0 | 1 | 2;
  cutawayOpen: number;
  offPropertySwipeProgress: number;
  drawerPullOut: number;
  exfilCrateLift: number;
}

export interface ImdsStep4State {
  phaseIndex: 0 | 1 | 2;
  cutawayOpen: number;
  radarAlertPulse: number;
  turnstileBarrierDrop: number;
  hopLimitShieldGlow: number;
}

export interface ImdsMemoryDiffState {
  phaseIndex: 0 | 1 | 2;
  cutawayOpen: number;
  leftCardLeakGlow: number;
  forensicSweepProgress: number;
  gantrySweepX: number;
  rightTurnstileLockGlow: number;
}

export const IMDS_BRIEFING_DURATION_SEC = 45.0;
export const IMDS_STEP_DURATION_SEC = 24.0;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function resolveCutaway(
  mode: ImdsStepCutawayInput,
  autoValue: number
): number {
  if (mode === 'OPEN') return 1;
  if (mode === 'SEALED') return 0;
  return clamp01(autoValue);
}

export function evaluateImdsChoreography(
  timeSec: number,
  cutawayInput: ImdsStepCutawayInput = 'AUTO'
): ImdsChoreographyState {
  const wrapped =
    ((timeSec % IMDS_BRIEFING_DURATION_SEC) + IMDS_BRIEFING_DURATION_SEC) %
    IMDS_BRIEFING_DURATION_SEC;

  let actIndex: 1 | 2 | 3 | 4 | 5 = 1;
  let cutawayMode: ImdsCutawayMode = 'DESK_SSRF';
  if (wrapped < 9.45) {
    actIndex = 1;
    cutawayMode = 'DESK_SSRF';
  } else if (wrapped < 18.9) {
    actIndex = 2;
    cutawayMode = 'KEYCARD_DISPENSE';
  } else if (wrapped < 29.25) {
    actIndex = 3;
    cutawayMode = 'VAULT_DRAIN';
  } else if (wrapped < 37.8) {
    actIndex = 4;
    cutawayMode = 'OUTSIDE_ALARM';
  } else {
    actIndex = 5;
    cutawayMode = 'IMDSV2_TURNSTILE';
  }

  const autoCut =
    smoothstep(8.2, 11.4, wrapped) * (1 - smoothstep(37.2, 40.0, wrapped) * 0.45);

  return {
    actIndex,
    cutawayMode,
    slipSlideProgress: smoothstep(0.8, 8.6, wrapped),
    kioskCutawayOpen: resolveCutaway(cutawayInput, autoCut),
    keycardDispenseProgress: smoothstep(10.0, 18.2, wrapped),
    vaultDrainProgress: smoothstep(19.2, 28.4, wrapped),
    outsideAlarmIntensity:
      wrapped >= 37.8
        ? 0.14
        : smoothstep(29.25, 32.5, wrapped) * (0.72 + 0.28 * Math.sin(wrapped * 5.2)),
    turnstileLockDrop: smoothstep(37.8, 43.2, wrapped),
    imdsLocked: wrapped >= 38.6,
  };
}

export function evaluateImdsStep1State(
  normalizedT: number,
  cutawayMode: ImdsStepCutawayInput = 'AUTO'
): ImdsStep1State {
  const t = clamp01(normalizedT);
  const phaseIndex: 0 | 1 | 2 = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  return {
    phaseIndex,
    cutawayOpen: resolveCutaway(cutawayMode, smoothstep(0.22, 0.42, t)),
    slipForwardProgress: smoothstep(0.04, 0.34, t),
    proxyRedirectPulse: smoothstep(0.32, 0.66, t),
    roleNameEchoGlow: smoothstep(0.66, 0.95, t),
  };
}

export function evaluateImdsStep2State(
  normalizedT: number,
  cutawayMode: ImdsStepCutawayInput = 'AUTO'
): ImdsStep2State {
  const t = clamp01(normalizedT);
  const phaseIndex: 0 | 1 | 2 = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  return {
    phaseIndex,
    cutawayOpen: resolveCutaway(cutawayMode, smoothstep(0.20, 0.40, t)),
    kioskRequestProgress: smoothstep(0.04, 0.34, t),
    keycardEjectHeight: smoothstep(0.34, 0.68, t),
    tokenEnvelopeGlow: smoothstep(0.66, 0.95, t),
  };
}

export function evaluateImdsStep3State(
  normalizedT: number,
  cutawayMode: ImdsStepCutawayInput = 'AUTO'
): ImdsStep3State {
  const t = clamp01(normalizedT);
  const phaseIndex: 0 | 1 | 2 = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  return {
    phaseIndex,
    cutawayOpen: resolveCutaway(cutawayMode, smoothstep(0.24, 0.44, t)),
    offPropertySwipeProgress: smoothstep(0.04, 0.34, t),
    drawerPullOut: smoothstep(0.34, 0.68, t),
    exfilCrateLift: smoothstep(0.66, 0.95, t),
  };
}

export function evaluateImdsStep4State(
  normalizedT: number,
  cutawayMode: ImdsStepCutawayInput = 'AUTO'
): ImdsStep4State {
  const t = clamp01(normalizedT);
  const phaseIndex: 0 | 1 | 2 = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  return {
    phaseIndex,
    cutawayOpen: resolveCutaway(cutawayMode, smoothstep(0.22, 0.42, t)),
    radarAlertPulse: smoothstep(0.04, 0.34, t),
    turnstileBarrierDrop: smoothstep(0.34, 0.68, t),
    hopLimitShieldGlow: smoothstep(0.66, 0.95, t),
  };
}

export function evaluateImdsMemoryDiffState(
  normalizedT: number,
  cutawayMode: ImdsStepCutawayInput = 'AUTO'
): ImdsMemoryDiffState {
  const t = clamp01(normalizedT);
  const phaseIndex: 0 | 1 | 2 = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const sweep = smoothstep(0.28, 0.74, t);
  const gantrySweepX =
    sweep <= 0
      ? 0
      : sweep < 0.5
        ? -3.5 * (sweep * 2)
        : -3.5 + 7.0 * ((sweep - 0.5) * 2);
  return {
    phaseIndex,
    cutawayOpen: resolveCutaway(cutawayMode, smoothstep(0.16, 0.38, t)),
    leftCardLeakGlow: smoothstep(0.04, 0.38, t),
    forensicSweepProgress: sweep,
    gantrySweepX,
    rightTurnstileLockGlow: smoothstep(0.66, 0.95, t),
  };
}
