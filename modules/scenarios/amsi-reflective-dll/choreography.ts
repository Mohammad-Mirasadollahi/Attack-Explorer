/**
 * Pure deterministic 5-Act choreography state machine for #002
 * Fileless AMSI Memory Bypass & Reflective DLL Injection (`amsi-reflective-dll`).
 *
 * Universe: Automated X-Ray Inspection Chamber & Zero-Floor Levitation Workshop.
 * MOD-19 calibrated: 45.0s briefing cycle, 24.0s per-section cycles.
 */

export type AmsiCutawayMode = 'AUTO' | 'OPEN' | 'SEALED';

export interface AmsiStoryAct {
  id: number;
  label: string;
  shortTitle: string;
  storyTitle: string;
  technicalTitle: string;
  start: number;
  end: number;
  accentHex: string;
}

export const AMSI_TIMELINE_DURATION_SEC = 45;
export const AMSI_STEP_DURATION_SEC = 24;

export const AMSI_STORY_ACTS: AmsiStoryAct[] = [
  {
    id: 0,
    label: 'Act 1 · X-Ray Enforcement',
    shortTitle: 'Act 1',
    storyTitle: 'X-Ray Belt Blocks Red Contraband',
    technicalTitle: 'Normal AMSI Scan -> Defender Blocks Threat',
    start: 0.0,
    end: 0.18,
    accentHex: '#06B6D4',
  },
  {
    id: 1,
    label: 'Act 2 · Hatch Unlock',
    shortTitle: 'Act 2',
    storyTitle: 'Wrench Unbolts Side Circuit Hatch',
    technicalTitle: 'GetProcAddress + VirtualProtect (0x20 -> 0x40)',
    start: 0.18,
    end: 0.38,
    accentHex: '#F59E0B',
  },
  {
    id: 2,
    label: 'Act 3 · 6-Pin Jumper Swap',
    shortTitle: 'Act 3',
    storyTitle: '6 Copper Fuses Out, Brass Jumper In',
    technicalTitle: '6-Byte E_INVALIDARG Patch & RX Re-Lock',
    start: 0.38,
    end: 0.62,
    accentHex: '#E11D48',
  },
  {
    id: 3,
    label: 'Act 4 · Mid-Air Assembly',
    shortTitle: 'Act 4',
    storyTitle: 'Air-Tube Drop & Zero-Floor Drone Build',
    technicalTitle: 'WebClient.DownloadData + Reflective CLR Load',
    start: 0.62,
    end: 0.84,
    accentHex: '#A855F7',
  },
  {
    id: 4,
    label: 'Act 5 · Blind Watchtower',
    shortTitle: 'Act 5',
    storyTitle: 'Watchtower Reads Clean While Witnesses Glow',
    technicalTitle: 'AMSI Blinded · EID 4104 + EtwTiLogProtectVM',
    start: 0.84,
    end: 1.0,
    accentHex: '#10B981',
  },
];

export interface AmsiChoreographyState {
  t: number;
  actIndex: number;
  greenCrateX: number;
  greenCrateVisible: boolean;
  redCanisterX: number;
  redCanisterVisible: boolean;
  dropGateClosed: number;
  xrayAlertLevel: number;
  watchtowerWireLive: number;
  watchtowerSirenPulse: number;
  technicianX: number;
  technicianZ: number;
  technicianFacingY: number;
  wrenchVisible: boolean;
  wrenchTurnAngle: number;
  hatchOpenRad: number;
  rwxUnlockGlow: number;
  cutawayAmount: number;
  copperFusesExtracted: number;
  brassJumperInserted: number;
  skipPulseActive: number;
  paperTapeLength: number;
  uvHingeBeacon: number;
  airTubeDropProgress: number;
  droneAssemblyProgress: number;
  droneHoverY: number;
  droneSpinRad: number;
  warehouseScaleKg: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function segment(t: number, start: number, end: number): number {
  if (end <= start) return t >= end ? 1 : 0;
  return clamp01((t - start) / (end - start));
}

function easeOutCubic(x: number): number {
  const c = clamp01(x);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutQuad(x: number): number {
  const c = clamp01(x);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

export function getActiveAmsiActIndex(t: number): number {
  const clamped = clamp01(t);
  for (let i = AMSI_STORY_ACTS.length - 1; i >= 0; i -= 1) {
    if (clamped >= AMSI_STORY_ACTS[i].start) return i;
  }
  return 0;
}

export function evaluateAmsiChoreography(
  rawT: number,
  cutawayMode: AmsiCutawayMode = 'AUTO'
): AmsiChoreographyState {
  const t = clamp01(rawT);
  const actIndex = getActiveAmsiActIndex(t);

  const greenP = segment(t, 0.0, 0.085);
  const greenCrateVisible = t < 0.095;
  const greenCrateX = -6.2 + easeInOutQuad(greenP) * 5.6;

  const redApproach = segment(t, 0.08, 0.145);
  const redRetreat = segment(t, 0.175, 0.21);
  const redCanisterVisible = t >= 0.075 && t < 0.215;
  const redCanisterX =
    -6.0 + easeOutCubic(redApproach) * 3.1 - easeInOutQuad(redRetreat) * 2.2;

  const gateSlam = easeOutCubic(segment(t, 0.125, 0.148));
  const gateLift = easeInOutQuad(segment(t, 0.185, 0.23));
  const dropGateClosed = clamp01(gateSlam - gateLift);

  const xrayAlertLevel =
    t >= 0.115 && t <= 0.185
      ? Math.sin(segment(t, 0.115, 0.185) * Math.PI)
      : 0;

  const wireCutProgress = easeOutCubic(segment(t, 0.5, 0.54));
  const watchtowerWireLive = clamp01(1 - wireCutProgress);
  const watchtowerSirenPulse =
    t >= 0.12 && t <= 0.185 ? 0.5 + 0.5 * Math.sin(t * 95) : 0;

  const walkToPanel = easeInOutQuad(segment(t, 0.18, 0.25));
  const stepBackToRing = easeInOutQuad(segment(t, 0.6, 0.7));
  const technicianX = -4.2 + walkToPanel * 2.1 + stepBackToRing * 4.4;
  const technicianZ = 2.4 - walkToPanel * 0.9 + stepBackToRing * 0.4;
  const technicianFacingY =
    t < 0.6 ? -Math.PI * 0.18 * walkToPanel : Math.PI * 0.35 * stepBackToRing;

  const wrenchVisible = t >= 0.24 && t <= 0.37;
  const wrenchTurnAngle = easeInOutQuad(segment(t, 0.25, 0.34)) * Math.PI * 1.5;

  const hatchOpen = easeOutCubic(segment(t, 0.29, 0.37));
  const hatchClose = easeInOutQuad(segment(t, 0.55, 0.61));
  const hatchOpenFactor = clamp01(hatchOpen - hatchClose);
  const hatchOpenRad = hatchOpenFactor * ((105 * Math.PI) / 180);

  const rwxUnlockGlow = clamp01(
    easeOutCubic(segment(t, 0.28, 0.35)) - easeInOutQuad(segment(t, 0.56, 0.61))
  );

  const autoCutaway = clamp01(
    easeOutCubic(segment(t, 0.35, 0.41)) -
      easeInOutQuad(segment(t, 0.62, 0.68)) +
      easeOutCubic(segment(t, 0.86, 0.92)) * 0.85
  );
  const cutawayAmount =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCutaway;

  const copperFusesExtracted = easeInOutQuad(segment(t, 0.39, 0.48));
  const brassJumperInserted = easeOutCubic(segment(t, 0.48, 0.55));
  const paperTapeLength = easeOutCubic(segment(t, 0.2, 0.36));

  const unlockFlash =
    t >= 0.29 && t <= 0.44
      ? 0.65 + 0.35 * Math.sin(segment(t, 0.29, 0.44) * Math.PI * 5)
      : 0;
  const finaleWitness = easeOutCubic(segment(t, 0.84, 0.91)) * 0.92;
  const uvHingeBeacon = clamp01(Math.max(unlockFlash, finaleWitness));

  const airTubeDropProgress = easeOutCubic(segment(t, 0.62, 0.72));
  const skipPulseActive =
    t >= 0.68 && t <= 0.8 ? Math.sin(segment(t, 0.68, 0.8) * Math.PI) : 0;
  const droneAssemblyProgress = easeInOutQuad(segment(t, 0.7, 0.84));
  const droneHoverY =
    2.15 + Math.sin(t * Math.PI * 10) * 0.12 * clamp01(droneAssemblyProgress + 0.2);
  const droneSpinRad = segment(t, 0.72, 1.0) * Math.PI * 4.5;

  return {
    t,
    actIndex,
    greenCrateX,
    greenCrateVisible,
    redCanisterX,
    redCanisterVisible,
    dropGateClosed,
    xrayAlertLevel,
    watchtowerWireLive,
    watchtowerSirenPulse,
    technicianX,
    technicianZ,
    technicianFacingY,
    wrenchVisible,
    wrenchTurnAngle,
    hatchOpenRad,
    rwxUnlockGlow,
    cutawayAmount,
    copperFusesExtracted,
    brassJumperInserted,
    skipPulseActive,
    paperTapeLength,
    uvHingeBeacon,
    airTubeDropProgress,
    droneAssemblyProgress,
    droneHoverY,
    droneSpinRad,
    warehouseScaleKg: 0,
  };
}

export interface AmsiStep1State {
  phaseIndex: number;
  scrollUnroll: number;
  magnifierX: number;
  addressLocked: number;
  paperTapeProgress: number;
  cutawayLift: number;
}

export function evaluateAmsiStep1State(
  rawT: number,
  cutawayMode: AmsiCutawayMode = 'AUTO'
): AmsiStep1State {
  const t = clamp01(rawT);
  const phaseIndex = t < 0.33 ? 0 : t < 0.67 ? 1 : 2;
  const scrollUnroll = easeOutCubic(segment(t, 0.04, 0.32));
  const magnifierX = -2.4 + easeInOutQuad(segment(t, 0.28, 0.66)) * 2.55;
  const addressLocked = easeOutCubic(segment(t, 0.56, 0.72));
  const paperTapeProgress = easeOutCubic(segment(t, 0.64, 0.96));
  const autoCutaway = easeInOutQuad(segment(t, 0.34, 0.62));
  const cutawayLift =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCutaway;
  return {
    phaseIndex,
    scrollUnroll,
    magnifierX,
    addressLocked,
    paperTapeProgress,
    cutawayLift,
  };
}

export interface AmsiStep2State {
  phaseIndex: number;
  wrenchAngle: number;
  hatchOpenRad: number;
  cowForkSlide: number;
  rwxGlow: number;
  ring0Beacon: number;
  cutawayLift: number;
}

export function evaluateAmsiStep2State(
  rawT: number,
  cutawayMode: AmsiCutawayMode = 'AUTO'
): AmsiStep2State {
  const t = clamp01(rawT);
  const phaseIndex = t < 0.33 ? 0 : t < 0.67 ? 1 : 2;
  const wrenchAngle = easeInOutQuad(segment(t, 0.22, 0.54)) * Math.PI * 2.0;
  const hatchOpenRad = easeOutCubic(segment(t, 0.34, 0.62)) * ((105 * Math.PI) / 180);
  const cowForkSlide = easeInOutQuad(segment(t, 0.38, 0.68));
  const rwxGlow = easeOutCubic(segment(t, 0.42, 0.68));
  const ring0Beacon = easeOutCubic(segment(t, 0.66, 0.92));
  const autoCutaway = easeInOutQuad(segment(t, 0.34, 0.6));
  const cutawayLift =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCutaway;
  return {
    phaseIndex,
    wrenchAngle,
    hatchOpenRad,
    cowForkSlide,
    rwxGlow,
    ring0Beacon,
    cutawayLift,
  };
}

export interface AmsiStep3State {
  phaseIndex: number;
  fusesExtracted: number;
  jumperSeated: number;
  wirePower: number;
  hatchRelocked: number;
  bounceProgress: number;
  cutawayLift: number;
}

export function evaluateAmsiStep3State(
  rawT: number,
  cutawayMode: AmsiCutawayMode = 'AUTO'
): AmsiStep3State {
  const t = clamp01(rawT);
  const phaseIndex = t < 0.33 ? 0 : t < 0.7 ? 1 : 2;
  const fusesExtracted = easeInOutQuad(segment(t, 0.08, 0.36));
  const jumperSeated = easeOutCubic(segment(t, 0.36, 0.64));
  const wirePower = clamp01(1 - easeOutCubic(segment(t, 0.56, 0.68)));
  const hatchRelocked = easeInOutQuad(segment(t, 0.7, 0.9));
  const bounceProgress = segment(t, 0.66, 0.98);
  const autoCutaway = clamp01(
    easeOutCubic(segment(t, 0.05, 0.22)) -
      easeInOutQuad(segment(t, 0.74, 0.92)) * 0.55
  );
  const cutawayLift =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCutaway;
  return {
    phaseIndex,
    fusesExtracted,
    jumperSeated,
    wirePower,
    hatchRelocked,
    bounceProgress,
    cutawayLift,
  };
}

export interface AmsiStep4State {
  phaseIndex: number;
  capsuleDrop: number;
  droneAssembly: number;
  droneHoverY: number;
  droneSpinRad: number;
  clrEtwLock: number;
  floorScaleKg: number;
  cutawayLift: number;
}

export function evaluateAmsiStep4State(
  rawT: number,
  cutawayMode: AmsiCutawayMode = 'AUTO'
): AmsiStep4State {
  const t = clamp01(rawT);
  const phaseIndex = t < 0.33 ? 0 : t < 0.67 ? 1 : 2;
  const capsuleDrop = easeOutCubic(segment(t, 0.05, 0.34));
  const droneAssembly = easeInOutQuad(segment(t, 0.34, 0.72));
  const droneHoverY = 2.05 + droneAssembly * 0.38;
  const droneSpinRad = segment(t, 0.42, 1.0) * Math.PI * 3.5;
  const clrEtwLock = easeOutCubic(segment(t, 0.68, 0.95));
  const autoCutaway = easeInOutQuad(segment(t, 0.3, 0.62));
  const cutawayLift =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCutaway;
  return {
    phaseIndex,
    capsuleDrop,
    droneAssembly,
    droneHoverY,
    droneSpinRad,
    clrEtwLock,
    floorScaleKg: 0,
    cutawayLift,
  };
}

export interface AmsiMemoryDiffState {
  phaseIndex: number;
  scannerX: number;
  dirtyHighlight: number;
  unbackedHighlight: number;
  droneSpinRad: number;
  cutawayLift: number;
}

export function evaluateAmsiMemoryDiffState(
  rawT: number,
  cutawayMode: AmsiCutawayMode = 'AUTO'
): AmsiMemoryDiffState {
  const t = clamp01(rawT);
  const phaseIndex = t < 0.33 ? 0 : t < 0.67 ? 1 : 2;
  // Centered start at x=0 to keep top-left Storyboard HUD clear at t=0
  const scannerX = Math.sin(easeInOutQuad(segment(t, 0.06, 0.94)) * Math.PI * 1.5) * 3.4;
  const dirtyHighlight = easeOutCubic(segment(t, 0.34, 0.56));
  const unbackedHighlight = easeOutCubic(segment(t, 0.66, 0.9));
  const droneSpinRad = t * Math.PI * 3.0;
  const autoCutaway = easeInOutQuad(segment(t, 0.28, 0.62));
  const cutawayLift =
    cutawayMode === 'OPEN' ? 1 : cutawayMode === 'SEALED' ? 0 : autoCutaway;
  return {
    phaseIndex,
    scannerX,
    dirtyHighlight,
    unbackedHighlight,
    droneSpinRad,
    cutawayLift,
  };
}
