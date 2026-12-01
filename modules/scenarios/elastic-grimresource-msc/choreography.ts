export type GrimCutawayMode = 'AUTO' | 'OPEN' | 'SEALED';

export const GRIM_BRIEFING_DURATION_SEC = 45;
export const GRIM_STEP_DURATION_SEC = 24;

export interface GrimBriefingState {
  actIndex: number;
  folderOpenProgress: number;
  prismBeamProgress: number;
  pressAssembleProgress: number;
  boothInjectProgress: number;
  watchtowerLock: number;
  cutawayOpen: number;
}

export interface GrimStep1State {
  phaseIndex: number;
  folderSlideProgress: number;
  coverFlipProgress: number;
  indexCardGlow: number;
  cutawayOpen: number;
}

export interface GrimStep2State {
  phaseIndex: number;
  beamFireProgress: number;
  prismDeflectProgress: number;
  chuteRibbonProgress: number;
  cutawayOpen: number;
}

export interface GrimStep3State {
  phaseIndex: number;
  stripFeedProgress: number;
  rollerSpinRate: number;
  engineAssembleProgress: number;
  cutawayOpen: number;
}

export interface GrimStep4State {
  phaseIndex: number;
  lockerTransferProgress: number;
  beaconPulse: number;
  watchtowerSweep: number;
  cutawayOpen: number;
}

export interface GrimMemoryDiffState {
  phaseIndex: number;
  scannerX: number;
  clrMismatchGlow: number;
  sectionMismatchGlow: number;
  cutawayOpen: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function seg(t: number, start: number, end: number): number {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp01((t - start) / (end - start));
}

export function evaluateGrimBriefingState(
  elapsedSec: number,
  cutawayMode: GrimCutawayMode = 'AUTO'
): GrimBriefingState {
  const wrapped =
    ((elapsedSec % GRIM_BRIEFING_DURATION_SEC) + GRIM_BRIEFING_DURATION_SEC) %
    GRIM_BRIEFING_DURATION_SEC;
  const t = wrapped / GRIM_BRIEFING_DURATION_SEC;

  let actIndex = 0;
  if (wrapped >= 36) actIndex = 4;
  else if (wrapped >= 27) actIndex = 3;
  else if (wrapped >= 18) actIndex = 2;
  else if (wrapped >= 9) actIndex = 1;

  const autoCut = seg(t, 0.16, 0.34);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;

  return {
    actIndex,
    folderOpenProgress: seg(t, 0.03, 0.19),
    prismBeamProgress: seg(t, 0.21, 0.39),
    pressAssembleProgress: seg(t, 0.41, 0.6),
    boothInjectProgress: seg(t, 0.62, 0.8),
    watchtowerLock: seg(t, 0.81, 0.96),
    cutawayOpen,
  };
}

export function evaluateGrimStep1State(
  tNorm: number,
  cutawayMode: GrimCutawayMode = 'AUTO'
): GrimStep1State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.24, 0.46);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    folderSlideProgress: seg(t, 0.04, 0.33),
    coverFlipProgress: seg(t, 0.34, 0.66),
    indexCardGlow: seg(t, 0.65, 0.95),
    cutawayOpen,
  };
}

export function evaluateGrimStep2State(
  tNorm: number,
  cutawayMode: GrimCutawayMode = 'AUTO'
): GrimStep2State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.15, 0.36);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    beamFireProgress: seg(t, 0.04, 0.33),
    prismDeflectProgress: seg(t, 0.34, 0.66),
    chuteRibbonProgress: seg(t, 0.66, 0.96),
    cutawayOpen,
  };
}

export function evaluateGrimStep3State(
  tNorm: number,
  cutawayMode: GrimCutawayMode = 'AUTO'
): GrimStep3State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.14, 0.35);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  const stripFeedProgress = seg(t, 0.04, 0.35);
  const engineAssembleProgress = seg(t, 0.38, 0.92);
  const rollerSpinRate = 1.4 + stripFeedProgress * 3.8 + engineAssembleProgress * 2.2;
  return {
    phaseIndex,
    stripFeedProgress,
    rollerSpinRate,
    engineAssembleProgress,
    cutawayOpen,
  };
}

export function evaluateGrimStep4State(
  tNorm: number,
  cutawayMode: GrimCutawayMode = 'AUTO'
): GrimStep4State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.16, 0.38);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    lockerTransferProgress: seg(t, 0.04, 0.42),
    beaconPulse: seg(t, 0.38, 0.72),
    watchtowerSweep: seg(t, 0.66, 0.96),
    cutawayOpen,
  };
}

export function evaluateGrimMemoryDiffState(
  tNorm: number,
  cutawayMode: GrimCutawayMode = 'AUTO'
): GrimMemoryDiffState {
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
        ? -4.1 * (sweep * 2)
        : -4.1 + 8.2 * ((sweep - 0.5) * 2);
  return {
    phaseIndex,
    scannerX,
    clrMismatchGlow: seg(t, 0.32, 0.66),
    sectionMismatchGlow: seg(t, 0.64, 0.95),
    cutawayOpen,
  };
}
