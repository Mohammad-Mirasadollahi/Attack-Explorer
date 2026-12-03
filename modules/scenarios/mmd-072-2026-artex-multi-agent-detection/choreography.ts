export type ArtexCutawayMode = 'AUTO' | 'OPEN' | 'SEALED';

export const ARTEX_BRIEFING_DURATION_SEC = 45;
export const ARTEX_STEP_DURATION_SEC = 24;

export interface ArtexBriefingState {
  actIndex: number;
  swarmDeployProgress: number;
  vaultRetryProgress: number;
  hatchRelayProgress: number;
  egressFlashProgress: number;
  towerLockProgress: number;
  cutawayOpen: number;
}

export interface ArtexStep1State {
  phaseIndex: number;
  droneSweepProgress: number;
  dialerSpinRate: number;
  doorAlarmGlow: number;
  cutawayOpen: number;
}

export interface ArtexStep2State {
  phaseIndex: number;
  armRetryProgress: number;
  badgePromoteProgress: number;
  secretKeyMintProgress: number;
  cutawayOpen: number;
}

export interface ArtexStep3State {
  phaseIndex: number;
  hatchOpenProgress: number;
  relayDropProgress: number;
  crawlspacePivotProgress: number;
  cutawayOpen: number;
}

export interface ArtexStep4State {
  phaseIndex: number;
  t4BinSortProgress: number;
  t3EgressPulse: number;
  t1GateLockProgress: number;
  cutawayOpen: number;
}

export interface ArtexMemoryDiffState {
  phaseIndex: number;
  scannerX: number;
  t4HoldGlow: number;
  t1ChainLockGlow: number;
  cutawayOpen: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function seg(t: number, start: number, end: number): number {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp01((t - start) / (end - start));
}

export function evaluateArtexBriefingState(
  elapsedSec: number,
  cutawayMode: ArtexCutawayMode = 'AUTO'
): ArtexBriefingState {
  const wrapped =
    ((elapsedSec % ARTEX_BRIEFING_DURATION_SEC) + ARTEX_BRIEFING_DURATION_SEC) %
    ARTEX_BRIEFING_DURATION_SEC;
  const t = wrapped / ARTEX_BRIEFING_DURATION_SEC;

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
    swarmDeployProgress: seg(t, 0.03, 0.19),
    vaultRetryProgress: seg(t, 0.21, 0.39),
    hatchRelayProgress: seg(t, 0.41, 0.6),
    egressFlashProgress: seg(t, 0.62, 0.8),
    towerLockProgress: seg(t, 0.81, 0.96),
    cutawayOpen,
  };
}

export function evaluateArtexStep1State(
  tNorm: number,
  cutawayMode: ArtexCutawayMode = 'AUTO'
): ArtexStep1State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.22, 0.44);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  const droneSweepProgress = seg(t, 0.04, 0.42);
  const doorAlarmGlow = seg(t, 0.62, 0.95);
  const dialerSpinRate = 1.6 + seg(t, 0.32, 0.68) * 5.2 + doorAlarmGlow * 2.0;
  return {
    phaseIndex,
    droneSweepProgress,
    dialerSpinRate,
    doorAlarmGlow,
    cutawayOpen,
  };
}

export function evaluateArtexStep2State(
  tNorm: number,
  cutawayMode: ArtexCutawayMode = 'AUTO'
): ArtexStep2State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.16, 0.38);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    armRetryProgress: seg(t, 0.04, 0.36),
    badgePromoteProgress: seg(t, 0.35, 0.68),
    secretKeyMintProgress: seg(t, 0.66, 0.96),
    cutawayOpen,
  };
}

export function evaluateArtexStep3State(
  tNorm: number,
  cutawayMode: ArtexCutawayMode = 'AUTO'
): ArtexStep3State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.14, 0.36);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    hatchOpenProgress: seg(t, 0.04, 0.34),
    relayDropProgress: seg(t, 0.34, 0.68),
    crawlspacePivotProgress: seg(t, 0.66, 0.96),
    cutawayOpen,
  };
}

export function evaluateArtexStep4State(
  tNorm: number,
  cutawayMode: ArtexCutawayMode = 'AUTO'
): ArtexStep4State {
  const t = clamp01(tNorm);
  const phaseIndex = t < 1 / 3 ? 0 : t < 2 / 3 ? 1 : 2;
  const autoCut = seg(t, 0.14, 0.36);
  const cutawayOpen =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCut;
  return {
    phaseIndex,
    t4BinSortProgress: seg(t, 0.04, 0.35),
    t3EgressPulse: seg(t, 0.34, 0.68),
    t1GateLockProgress: seg(t, 0.66, 0.96),
    cutawayOpen,
  };
}

export function evaluateArtexMemoryDiffState(
  tNorm: number,
  cutawayMode: ArtexCutawayMode = 'AUTO'
): ArtexMemoryDiffState {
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
    t4HoldGlow: seg(t, 0.32, 0.66),
    t1ChainLockGlow: seg(t, 0.64, 0.95),
    cutawayOpen,
  };
}
