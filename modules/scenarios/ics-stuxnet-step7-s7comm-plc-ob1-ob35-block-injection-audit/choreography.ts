export type StuxnetCutawayMode = 'AUTO' | 'OPEN' | 'SEALED';

export const STUXNET_BRIEFING_DURATION_SEC = 45;
export const STUXNET_STEP_DURATION_SEC = 24;

export interface StuxnetBriefingState {
  actIndex: number;
  usbInsertProgress: number;
  shimDropProgress: number;
  rotorHz: number;
  rotorShake: number;
  replayLoopActive: boolean;
  auditLaserSweep: number;
  cutawayOpen: number;
}

export interface StuxnetStep1State {
  phaseIndex: number;
  usbSlideProgress: number;
  lnkPopProgress: number;
  cloakPlateProgress: number;
  cutawayOpen: number;
}

export interface StuxnetStep2State {
  phaseIndex: number;
  cableUnboltProgress: number;
  shimClampProgress: number;
  interceptPulse: number;
  cutawayOpen: number;
}

export interface StuxnetStep3State {
  phaseIndex: number;
  packetDropProgress: number;
  rotorHz: number;
  rotorShake: number;
  stressGlow: number;
  cutawayOpen: number;
}

export interface StuxnetStep4State {
  phaseIndex: number;
  replayLoopProgress: number;
  rotorRealStress: number;
  cleanAuditLock: number;
  cutawayOpen: number;
}

export interface StuxnetMemoryDiffState {
  phaseIndex: number;
  scannerX: number;
  plcMismatchGlow: number;
  shimMismatchGlow: number;
  cutawayOpen: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function seg(t: number, start: number, end: number): number {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp01((t - start) / (end - start));
}

export function evaluateStuxnetBriefingState(
  elapsedSec: number,
  cutawayMode: StuxnetCutawayMode = 'AUTO'
): StuxnetBriefingState {
  const wrapped =
    ((elapsedSec % STUXNET_BRIEFING_DURATION_SEC) + STUXNET_BRIEFING_DURATION_SEC) %
    STUXNET_BRIEFING_DURATION_SEC;
  const t = wrapped / STUXNET_BRIEFING_DURATION_SEC;

  let actIndex = 0;
  if (wrapped >= 36) actIndex = 4;
  else if (wrapped >= 27) actIndex = 3;
  else if (wrapped >= 18) actIndex = 2;
  else if (wrapped >= 9) actIndex = 1;

  const usbInsertProgress = seg(t, 0.03, 0.18);
  const shimDropProgress = seg(t, 0.21, 0.39);
  const rampUp = seg(t, 0.42, 0.56);
  const slamDown = seg(t, 0.58, 0.72);
  const recover = seg(t, 0.78, 0.9);

  let rotorHz = 1064;
  if (t >= 0.42 && t < 0.58) {
    rotorHz = 1064 + rampUp * (1410 - 1064);
  } else if (t >= 0.58 && t < 0.78) {
    rotorHz = 1410 - slamDown * (1410 - 2);
  } else if (t >= 0.78) {
    rotorHz = 2 + recover * (1064 - 2);
  }

  const rotorShake =
    t >= 0.44 && t < 0.76 ? clamp01(Math.sin(wrapped * 22) * 0.5 + 0.5) * 0.9 : 0.04;
  const replayLoopActive = t >= 0.44 && t < 0.82;
  const auditLaserSweep = seg(t, 0.8, 0.97);

  const autoCut = seg(t, 0.18, 0.34);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;

  return {
    actIndex,
    usbInsertProgress,
    shimDropProgress,
    rotorHz,
    rotorShake,
    replayLoopActive,
    auditLaserSweep,
    cutawayOpen,
  };
}

export function evaluateStuxnetStep1State(
  tNorm: number,
  cutawayMode: StuxnetCutawayMode = 'AUTO'
): StuxnetStep1State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.25, 0.45);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    usbSlideProgress: seg(t, 0.04, 0.32),
    lnkPopProgress: seg(t, 0.34, 0.64),
    cloakPlateProgress: seg(t, 0.66, 0.95),
    cutawayOpen,
  };
}

export function evaluateStuxnetStep2State(
  tNorm: number,
  cutawayMode: StuxnetCutawayMode = 'AUTO'
): StuxnetStep2State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.15, 0.35);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    cableUnboltProgress: seg(t, 0.05, 0.33),
    shimClampProgress: seg(t, 0.35, 0.66),
    interceptPulse: seg(t, 0.68, 0.96),
    cutawayOpen,
  };
}

export function evaluateStuxnetStep3State(
  tNorm: number,
  cutawayMode: StuxnetCutawayMode = 'AUTO'
): StuxnetStep3State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.12, 0.32);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  const packetDropProgress = seg(t, 0.04, 0.34);
  const overspeed = seg(t, 0.34, 0.64);
  const stall = seg(t, 0.66, 0.92);
  const rotorHz =
    t < 0.34
      ? 1064
      : t < 0.66
        ? 1064 + overspeed * (1410 - 1064)
        : 1410 - stall * (1410 - 2);
  const stressGlow = clamp01(overspeed * 0.95);
  const rotorShake = t >= 0.38 && t <= 0.9 ? 0.85 : 0.05;
  return {
    phaseIndex,
    packetDropProgress,
    rotorHz,
    rotorShake,
    stressGlow,
    cutawayOpen,
  };
}

export function evaluateStuxnetStep4State(
  tNorm: number,
  cutawayMode: StuxnetCutawayMode = 'AUTO'
): StuxnetStep4State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.2, 0.42);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    replayLoopProgress: seg(t, 0.04, 0.38),
    rotorRealStress: 0.92 * (1 - seg(t, 0.72, 0.96) * 0.45),
    cleanAuditLock: seg(t, 0.62, 0.95),
    cutawayOpen,
  };
}

export function evaluateStuxnetMemoryDiffState(
  tNorm: number,
  cutawayMode: StuxnetCutawayMode = 'AUTO'
): StuxnetMemoryDiffState {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.14, 0.36);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  const sweep = seg(t, 0.12, 0.88);
  const scannerX =
    sweep <= 0
      ? 0
      : sweep < 0.5
        ? -4.35 * (sweep * 2)
        : -4.35 + 8.7 * ((sweep - 0.5) * 2);
  return {
    phaseIndex,
    scannerX,
    plcMismatchGlow: seg(t, 0.32, 0.66),
    shimMismatchGlow: seg(t, 0.64, 0.95),
    cutawayOpen,
  };
}
